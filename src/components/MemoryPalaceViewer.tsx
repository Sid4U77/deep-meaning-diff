import { useRef, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Text, Box, Sphere, Cylinder, Plane } from '@react-three/drei';
import { motion } from 'framer-motion';
import * as THREE from 'three';

interface MemoryPalaceViewerProps {
  notes: string;
}

interface PalaceObject {
  id: string;
  type: 'room' | 'object' | 'concept';
  title: string;
  content: string;
  position: [number, number, number];
  color: string;
  children?: PalaceObject[];
}

function PalaceRoom({ room, onHover, onUnhover, onClick }: {
  room: PalaceObject;
  onHover: (room: PalaceObject) => void;
  onUnhover: () => void;
  onClick: (room: PalaceObject) => void;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    if (meshRef.current && hovered) {
      meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime) * 0.1;
    }
  });

  return (
    <group position={room.position}>
      {/* Room Structure */}
      <Box
        ref={meshRef}
        args={[4, 3, 4]}
        position={[0, 1.5, 0]}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
          onHover(room);
        }}
        onPointerOut={(e) => {
          e.stopPropagation();
          setHovered(false);
          onUnhover();
        }}
        onClick={(e) => {
          e.stopPropagation();
          onClick(room);
        }}
      >
        <meshStandardMaterial
          color={room.color}
          transparent
          opacity={hovered ? 0.8 : 0.6}
          emissive={room.color}
          emissiveIntensity={hovered ? 0.2 : 0.1}
        />
      </Box>
      
      {/* Room Label */}
      <Text
        position={[0, 4, 0]}
        fontSize={0.5}
        color="#ffffff"
        anchorX="center"
        anchorY="middle"
        font="/fonts/helvetiker_regular.typeface.json"
      >
        {room.title}
      </Text>
      
      {/* Floor */}
      <Plane args={[5, 5]} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <meshStandardMaterial color="#1a1a2e" />
      </Plane>
      
      {/* Objects in room */}
      {room.children?.map((obj, index) => (
        <PalaceObject
          key={obj.id}
          object={obj}
          position={[
            (index % 3 - 1) * 1.5,
            0.5,
            Math.floor(index / 3) * 1.5 - 1
          ]}
          onHover={onHover}
          onUnhover={onUnhover}
          onClick={onClick}
        />
      ))}
    </group>
  );
}

function PalaceObject({ object, position, onHover, onUnhover, onClick }: {
  object: PalaceObject;
  position: [number, number, number];
  onHover: (obj: PalaceObject) => void;
  onUnhover: () => void;
  onClick: (obj: PalaceObject) => void;
}) {
  const [hovered, setHovered] = useState(false);

  const ObjectGeometry = () => {
    switch (object.type) {
      case 'concept':
        return <Sphere args={[0.3]} />;
      case 'object':
        return <Cylinder args={[0.2, 0.2, 0.6]} />;
      default:
        return <Box args={[0.4, 0.4, 0.4]} />;
    }
  };

  return (
    <group position={position}>
      <mesh
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
          onHover(object);
        }}
        onPointerOut={(e) => {
          e.stopPropagation();
          setHovered(false);
          onUnhover();
        }}
        onClick={(e) => {
          e.stopPropagation();
          onClick(object);
        }}
      >
        <ObjectGeometry />
        <meshStandardMaterial
          color={object.color}
          emissive={object.color}
          emissiveIntensity={hovered ? 0.3 : 0.1}
        />
      </mesh>
      
      {hovered && (
        <Text
          position={[0, 0.8, 0]}
          fontSize={0.2}
          color="#ffffff"
          anchorX="center"
          anchorY="middle"
        >
          {object.title}
        </Text>
      )}
    </group>
  );
}

function parseNotesToPalace(notes: string): PalaceObject[] {
  const lines = notes.split('\n').filter(line => line.trim());
  const rooms: PalaceObject[] = [];
  let currentRoom: PalaceObject | null = null;
  let objectCounter = 0;

  const colors = ['#8b5fff', '#00d4ff', '#ff6b9d', '#ffd93d', '#00ff88'];

  lines.forEach((line, index) => {
    const trimmed = line.trim();
    
    if (trimmed.startsWith('# ')) {
      // Main room
      if (currentRoom) rooms.push(currentRoom);
      currentRoom = {
        id: `room-${rooms.length}`,
        type: 'room',
        title: trimmed.substring(2),
        content: trimmed,
        position: [
          (rooms.length % 3 - 1) * 8,
          0,
          Math.floor(rooms.length / 3) * 8
        ],
        color: colors[rooms.length % colors.length],
        children: []
      };
    } else if (trimmed.startsWith('## ')) {
      // Sub-section (object in room)
      if (currentRoom) {
        const obj: PalaceObject = {
          id: `obj-${objectCounter++}`,
          type: 'object',
          title: trimmed.substring(3),
          content: trimmed,
          position: [0, 0, 0], // Will be positioned relative to room
          color: colors[(currentRoom.children?.length || 0) % colors.length],
          children: []
        };
        currentRoom.children?.push(obj);
      }
    } else if (trimmed.startsWith('- ')) {
      // Concept (small object)
      if (currentRoom && currentRoom.children && currentRoom.children.length > 0) {
        const parentObj = currentRoom.children[currentRoom.children.length - 1];
        if (!parentObj.children) parentObj.children = [];
        
        const concept: PalaceObject = {
          id: `concept-${objectCounter++}`,
          type: 'concept',
          title: trimmed.substring(2),
          content: trimmed,
          position: [0, 0, 0],
          color: colors[parentObj.children.length % colors.length]
        };
        parentObj.children.push(concept);
      }
    }
  });

  if (currentRoom) rooms.push(currentRoom);
  return rooms;
}

export const MemoryPalaceViewer = ({ notes }: MemoryPalaceViewerProps) => {
  const [palace, setPalace] = useState<PalaceObject[]>([]);
  const [selectedObject, setSelectedObject] = useState<PalaceObject | null>(null);
  const [hoveredObject, setHoveredObject] = useState<PalaceObject | null>(null);

  useEffect(() => {
    const parsedPalace = parseNotesToPalace(notes);
    setPalace(parsedPalace);
  }, [notes]);

  return (
    <div className="relative w-full h-screen bg-gradient-hero rounded-lg overflow-hidden">
      {/* 3D Canvas */}
      <Canvas camera={{ position: [10, 8, 10], fov: 60 }}>
        <ambientLight intensity={0.4} />
        <pointLight position={[10, 10, 10]} intensity={1} color="#8b5fff" />
        <pointLight position={[-10, 10, -10]} intensity={0.8} color="#00d4ff" />
        <spotLight position={[0, 15, 0]} intensity={0.5} angle={Math.PI / 4} />
        
        {palace.map((room) => (
          <PalaceRoom
            key={room.id}
            room={room}
            onHover={setHoveredObject}
            onUnhover={() => setHoveredObject(null)}
            onClick={setSelectedObject}
          />
        ))}
        
        <OrbitControls
          enablePan={true}
          enableZoom={true}
          enableRotate={true}
          maxPolarAngle={Math.PI / 2}
          minDistance={5}
          maxDistance={30}
        />
      </Canvas>
      
      {/* Info Panel */}
      {hoveredObject && (
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          className="absolute top-4 left-4 bg-card/90 backdrop-blur-sm rounded-lg p-4 max-w-xs shadow-elevated"
        >
          <h3 className="font-semibold text-lg mb-2">{hoveredObject.title}</h3>
          <p className="text-sm text-muted-foreground">{hoveredObject.content}</p>
          <div className="mt-2">
            <span className="text-xs px-2 py-1 bg-primary/20 text-primary rounded-full">
              {hoveredObject.type}
            </span>
          </div>
        </motion.div>
      )}
      
      {/* Mini Map */}
      <div className="absolute bottom-4 right-4 bg-card/90 backdrop-blur-sm rounded-lg p-4 w-48 h-32">
        <h4 className="text-sm font-semibold mb-2">Palace Map</h4>
        <div className="relative w-full h-full bg-secondary/20 rounded">
          {palace.map((room, index) => (
            <div
              key={room.id}
              className="absolute w-3 h-3 rounded"
              style={{
                backgroundColor: room.color,
                left: `${((index % 3) + 1) * 25}%`,
                top: `${(Math.floor(index / 3) + 1) * 30}%`,
              }}
            />
          ))}
        </div>
      </div>
      
      {/* Controls */}
      <div className="absolute top-4 right-4 bg-card/90 backdrop-blur-sm rounded-lg p-3">
        <div className="text-xs text-muted-foreground space-y-1">
          <div>🖱️ Click & Drag to rotate</div>
          <div>🔍 Scroll to zoom</div>
          <div>👆 Click objects for details</div>
        </div>
      </div>
    </div>
  );
};