# Memory Palace Maker — Backend (FastAPI)

FastAPI backend for **Memory Palace Maker** (repo: `Sid4U77/deep-meaning-diff`),
the Vite + React + TypeScript app that turns markdown notes into an
interactive 3D memory palace. This implements the "Backend Integration"
item from the app's own README roadmap.

The frontend is entirely client-side today: `FileUpload.tsx` reads files
with the browser `FileReader` and `MemoryPalaceViewer.tsx` parses notes
in-browser. This backend moves that parsing server-side and adds
persistence, using the same parsing rules so the API and the 3D viewer
agree on the palace structure.

## What it does

| Endpoint | Description |
|---|---|
| `GET /health` | Health check → `{"status": "ok"}` |
| `POST /parse` | Parse markdown/text notes → palace structure |
| `POST /parse-file` | Parse an uploaded `.md` / `.txt` file → palace structure |
| `POST /palaces` | Save a palace (from raw `notes` or pre-parsed `rooms`) |
| `GET /palaces` | List saved palaces (newest first; `?limit=&offset=`) |
| `GET /palaces/{id}` | Fetch one saved palace, with full rooms |
| `DELETE /palaces/{id}` | Delete a saved palace |

Interactive docs: `http://127.0.0.1:8000/docs`

## Parsing rules

Mirrored from `parseNotesToPalace` in
`src/components/MemoryPalaceViewer.tsx`:

- `# Heading` → a **room** (`type: "room"`). Rooms are laid out on a grid,
  3 per row, 8 units apart: `[(n % 3 - 1) * 8, 0, floor(n / 3) * 8]`.
- `## Subheading` → an **object** inside the current room
  (`type: "object"`). Ignored when no room is open yet.
- `- Bullet` → a **concept** inside the last object of the current room
  (`type: "concept"`). Ignored when the room has no object yet.
- Blank lines are skipped; `### ...` and any other line is ignored.
- Colours cycle through `#8b5fff`, `#00d4ff`, `#ff6b9d`, `#ffd93d`, `#00ff88`.
- Objects and concepts carry position `[0, 0, 0]` here, exactly as in the
  frontend parser — the viewer computes their positions relative to the
  room at render time.
- One shared counter supplies the numeric suffix for both `obj-N` and
  `concept-N` ids, as in the frontend.

## Run it

```bash
cd backend
python3 -m venv .venv
.venv/bin/pip install -r requirements.txt
.venv/bin/uvicorn main:app --reload --port 8000
```

The API listens on `http://127.0.0.1:8000`. CORS allows the Vite dev
server origin `http://localhost:5173`, so the React frontend can call it
directly during local development.

The SQLite database file `palaces.db` is created next to `main.py` on
first use. Override its location with `PALACE_DB_PATH`:

```bash
PALACE_DB_PATH=/path/to/palaces.db .venv/bin/uvicorn main:app --port 8000
```

## Example requests

Parse notes (the demo notes from `src/pages/Index.tsx`, trimmed):

```bash
curl -s -X POST http://127.0.0.1:8000/parse \
  -H 'Content-Type: application/json' \
  -d '{"notes": "# Memory Palace Demo\n\n## Frontend Development\n- React fundamentals\n- State management\n\n## 3D Graphics\n- Three.js basics\n- React Three Fiber"}'
```

Response (abridged): one room `Memory Palace Demo` at position
`[-8, 0, 0]`, two objects (`Frontend Development`, `3D Graphics`), four
concepts, with `room_count: 1, object_count: 2, concept_count: 4`.

Save a palace from raw notes:

```bash
curl -s -X POST http://127.0.0.1:8000/palaces \
  -H 'Content-Type: application/json' \
  -d '{"title": "Demo Palace", "notes": "# Memory Palace Demo\n\n## Frontend Development\n- React fundamentals"}'
```

List saved palaces and fetch one:

```bash
curl -s http://127.0.0.1:8000/palaces
curl -s http://127.0.0.1:8000/palaces/1
```

Upload a notes file instead of pasting text:

```bash
curl -s -X POST http://127.0.0.1:8000/parse-file \
  -F 'file=@notes.md;type=text/markdown'
```

## Limits

- **No authentication yet.** Anyone who can reach the server can read,
  save, and delete palaces. Do not expose it publicly as-is; user
  accounts are a future step (the roadmap item this backend starts).
- **SQLite local file.** Single-server storage; no migrations, no cloud
  sync. Back up `palaces.db` to keep saved palaces.
- **No AI calls.** Parsing is purely structural (headings / bullets);
  nothing is sent to any external service.
- **No frontend changes.** The React app still parses in-browser; wiring
  it to call this API is a separate step.
