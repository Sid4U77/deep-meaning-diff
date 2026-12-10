"""Memory Palace Maker — FastAPI backend.

Implements the "Backend Integration" item from the Memory Palace Maker
README roadmap (repo: Sid4U77/deep-meaning-diff): server-side parsing of
markdown/text notes into a palace structure, plus SQLite persistence for
saved palaces.

Parsing mirrors ``parseNotesToPalace`` in the frontend
(``src/components/MemoryPalaceViewer.tsx``) exactly, so the backend and the
React Three Fiber viewer agree on structure:

* ``# Heading``            -> a room (``type: "room"``)
* ``## Subheading``        -> an object inside the current room
  (``type: "object"``); ignored when no room is open yet
* ``- Bullet``             -> a concept inside the last object of the
  current room (``type: "concept"``); ignored when the room has no
  object yet
* Blank lines are skipped. ``### ...`` and any other line is ignored.
* Colours cycle through ``[#8b5fff, #00d4ff, #ff6b9d, #ffd93d, #00ff88]``.
* Room positions are laid out on a grid, 3 rooms per row, 8 units apart:
  ``[(n % 3 - 1) * 8, 0, floor(n / 3) * 8]`` where ``n`` is the room index.
* Objects and concepts carry position ``[0, 0, 0]`` here, exactly as in
  the frontend parser — the viewer computes their positions relative to
  the room at render time.
* One shared counter supplies the numeric suffix for both ``obj-N`` and
  ``concept-N`` ids, as in the frontend.

No user accounts, no paid keys, no AI calls. Persistence is a local
SQLite file (``palaces.db`` next to this module by default).
"""

import json
import math
import os
import sqlite3
from datetime import datetime, timezone
from pathlib import Path
from typing import List, Optional

from fastapi import FastAPI, File, HTTPException, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

COLORS = ["#8b5fff", "#00d4ff", "#ff6b9d", "#ffd93d", "#00ff88"]

DB_PATH = Path(os.environ.get("PALACE_DB_PATH", Path(__file__).parent / "palaces.db"))

app = FastAPI(
    title="Memory Palace Maker API",
    description=(
        "Parse markdown/text notes into a 3D memory palace structure "
        "(rooms from headings, objects from subheadings, concepts from "
        "bullet points) and save palaces to a local SQLite database."
    ),
    version="0.1.0",
)

# The Vite dev server origin, so the React frontend can call this API
# directly during local development.
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_methods=["*"],
    allow_headers=["*"],
)


# ---------------------------------------------------------------------------
# Models
# ---------------------------------------------------------------------------

class PalaceObject(BaseModel):
    id: str
    type: str = Field(pattern="^(room|object|concept)$")
    title: str
    content: str
    position: List[float]
    color: str
    children: Optional[List["PalaceObject"]] = None


PalaceObject.model_rebuild()


class ParseRequest(BaseModel):
    notes: str = Field(description="Markdown or plain-text notes to parse.")
    title: Optional[str] = Field(
        default=None, description="Optional palace title (echoed back, not parsed)."
    )


class ParseResponse(BaseModel):
    title: Optional[str] = None
    rooms: List[PalaceObject]
    room_count: int
    object_count: int
    concept_count: int


class PalaceCreate(BaseModel):
    title: str = Field(min_length=1, description="Name for the saved palace.")
    notes: Optional[str] = Field(
        default=None,
        description="Raw notes; parsed server-side when given. "
        "Takes precedence over `rooms`.",
    )
    rooms: Optional[List[PalaceObject]] = Field(
        default=None,
        description="Pre-parsed palace structure (e.g. a /parse response's "
        "`rooms`). Used only when `notes` is not given.",
    )


class PalaceSummary(BaseModel):
    id: int
    title: str
    room_count: int
    object_count: int
    concept_count: int
    created_at: str


class Palace(PalaceSummary):
    notes: Optional[str] = None
    rooms: List[PalaceObject]


# ---------------------------------------------------------------------------
# Parsing — mirrors parseNotesToPalace in MemoryPalaceViewer.tsx
# ---------------------------------------------------------------------------

def parse_notes_to_palace(notes: str) -> List[dict]:
    lines = [line for line in notes.split("\n") if line.strip()]
    rooms: List[dict] = []
    current_room: Optional[dict] = None
    object_counter = 0

    for line in lines:
        trimmed = line.strip()

        if trimmed.startswith("# "):
            # Main room
            if current_room is not None:
                rooms.append(current_room)
            current_room = {
                "id": f"room-{len(rooms)}",
                "type": "room",
                "title": trimmed[2:],
                "content": trimmed,
                "position": [
                    (len(rooms) % 3 - 1) * 8,
                    0,
                    math.floor(len(rooms) / 3) * 8,
                ],
                "color": COLORS[len(rooms) % len(COLORS)],
                "children": [],
            }
        elif trimmed.startswith("## "):
            # Sub-section (object in room)
            if current_room is not None:
                obj = {
                    "id": f"obj-{object_counter}",
                    "type": "object",
                    "title": trimmed[3:],
                    "content": trimmed,
                    "position": [0, 0, 0],
                    "color": COLORS[len(current_room["children"]) % len(COLORS)],
                    "children": [],
                }
                object_counter += 1
                current_room["children"].append(obj)
        elif trimmed.startswith("- "):
            # Concept (small object) under the last object in the room
            if (
                current_room is not None
                and current_room["children"]
            ):
                parent = current_room["children"][-1]
                concept = {
                    "id": f"concept-{object_counter}",
                    "type": "concept",
                    "title": trimmed[2:],
                    "content": trimmed,
                    "position": [0, 0, 0],
                    "color": COLORS[len(parent["children"]) % len(COLORS)],
                }
                object_counter += 1
                parent["children"].append(concept)

    if current_room is not None:
        rooms.append(current_room)
    return rooms


def count_nodes(rooms: List[dict]) -> tuple[int, int, int]:
    objects = sum(len(room.get("children") or []) for room in rooms)
    concepts = sum(
        len(obj.get("children") or [])
        for room in rooms
        for obj in (room.get("children") or [])
    )
    return len(rooms), objects, concepts


# ---------------------------------------------------------------------------
# SQLite persistence (stdlib sqlite3, no extra dependency)
# ---------------------------------------------------------------------------

def get_connection() -> sqlite3.Connection:
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    conn.execute(
        """CREATE TABLE IF NOT EXISTS palaces (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            title TEXT NOT NULL,
            notes TEXT,
            rooms_json TEXT NOT NULL,
            created_at TEXT NOT NULL
        )"""
    )
    conn.commit()
    return conn


def row_to_palace(row: sqlite3.Row, include_rooms: bool = True) -> dict:
    rooms = json.loads(row["rooms_json"])
    room_count, object_count, concept_count = count_nodes(rooms)
    data = {
        "id": row["id"],
        "title": row["title"],
        "room_count": room_count,
        "object_count": object_count,
        "concept_count": concept_count,
        "created_at": row["created_at"],
    }
    if include_rooms:
        data["notes"] = row["notes"]
        data["rooms"] = rooms
    return data


# ---------------------------------------------------------------------------
# Routes
# ---------------------------------------------------------------------------

@app.get("/", summary="Service info")
def root():
    return {
        "service": "Memory Palace Maker API",
        "version": "0.1.0",
        "docs": "/docs",
        "endpoints": [
            "GET /health",
            "POST /parse",
            "POST /parse-file",
            "POST /palaces",
            "GET /palaces",
            "GET /palaces/{id}",
            "DELETE /palaces/{id}",
        ],
    }


@app.get("/health", summary="Health check")
def health():
    return {"status": "ok"}


@app.post("/parse", response_model=ParseResponse, response_model_exclude_none=True, summary="Parse notes into a palace")
def parse_notes(payload: ParseRequest):
    rooms = parse_notes_to_palace(payload.notes)
    room_count, object_count, concept_count = count_nodes(rooms)
    return {
        "title": payload.title,
        "rooms": rooms,
        "room_count": room_count,
        "object_count": object_count,
        "concept_count": concept_count,
    }


@app.post(
    "/parse-file",
    response_model=ParseResponse,
    response_model_exclude_none=True,
    summary="Parse an uploaded .md / .txt file into a palace",
)
async def parse_file(file: UploadFile = File(...)):
    # Same acceptance rule as FileUpload.tsx: markdown (.md) or text (.txt).
    name = (file.filename or "").lower()
    if not (name.endswith(".md") or name.endswith(".txt")):
        raise HTTPException(
            status_code=400,
            detail="Please upload a markdown (.md) or text (.txt) file.",
        )
    raw = await file.read()
    try:
        notes = raw.decode("utf-8")
    except UnicodeDecodeError:
        raise HTTPException(status_code=400, detail="File is not valid UTF-8 text.")
    rooms = parse_notes_to_palace(notes)
    room_count, object_count, concept_count = count_nodes(rooms)
    return {
        "title": file.filename,
        "rooms": rooms,
        "room_count": room_count,
        "object_count": object_count,
        "concept_count": concept_count,
    }


@app.post("/palaces", response_model=Palace, response_model_exclude_none=True, status_code=201, summary="Save a palace")
def create_palace(payload: PalaceCreate):
    if payload.notes is not None:
        rooms = parse_notes_to_palace(payload.notes)
        notes = payload.notes
    elif payload.rooms is not None:
        rooms = [room.model_dump() for room in payload.rooms]
        notes = None
    else:
        raise HTTPException(
            status_code=422,
            detail="Provide either `notes` (raw markdown/text, parsed server-side) "
            "or `rooms` (a pre-parsed palace structure).",
        )
    created_at = datetime.now(timezone.utc).isoformat()
    conn = get_connection()
    try:
        cur = conn.execute(
            "INSERT INTO palaces (title, notes, rooms_json, created_at) "
            "VALUES (?, ?, ?, ?)",
            (payload.title, notes, json.dumps(rooms), created_at),
        )
        conn.commit()
        palace_id = cur.lastrowid
        row = conn.execute(
            "SELECT * FROM palaces WHERE id = ?", (palace_id,)
        ).fetchone()
    finally:
        conn.close()
    return row_to_palace(row)


@app.get("/palaces", response_model=List[PalaceSummary], summary="List saved palaces")
def list_palaces(limit: int = 50, offset: int = 0):
    conn = get_connection()
    try:
        rows = conn.execute(
            "SELECT * FROM palaces ORDER BY id DESC LIMIT ? OFFSET ?",
            (limit, offset),
        ).fetchall()
    finally:
        conn.close()
    return [row_to_palace(row, include_rooms=False) for row in rows]


@app.get("/palaces/{palace_id}", response_model=Palace, response_model_exclude_none=True, summary="Fetch one palace")
def get_palace(palace_id: int):
    conn = get_connection()
    try:
        row = conn.execute(
            "SELECT * FROM palaces WHERE id = ?", (palace_id,)
        ).fetchone()
    finally:
        conn.close()
    if row is None:
        raise HTTPException(status_code=404, detail="Palace not found.")
    return row_to_palace(row)


@app.delete("/palaces/{palace_id}", summary="Delete a saved palace")
def delete_palace(palace_id: int):
    conn = get_connection()
    try:
        cur = conn.execute("DELETE FROM palaces WHERE id = ?", (palace_id,))
        conn.commit()
        deleted = cur.rowcount
    finally:
        conn.close()
    if deleted == 0:
        raise HTTPException(status_code=404, detail="Palace not found.")
    return {"deleted": palace_id}
