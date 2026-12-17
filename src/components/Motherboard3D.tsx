import { useRef, useState, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Text, Html } from '@react-three/drei';
import * as THREE from 'three';
import { useNavigate } from 'react-router-dom';

interface ComponentPartProps {
  position: [number, number, number];
  size: [number, number, number];
  color: string;
  hoverColor: string;
  label: string;
  categoryId: string;
  onHover: (label: string | null) => void;
  isHovered: boolean;
}

function ComponentPart({ position, size, color, hoverColor, label, categoryId, onHover, isHovered }: ComponentPartProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const navigate = useNavigate();

  useFrame(() => {
    if (meshRef.current) {
      const targetScale = isHovered ? 1.05 : 1;
      meshRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1);
    }
  });

  return (
    <mesh
      ref={meshRef}
      position={position}
      onPointerOver={(e) => { e.stopPropagation(); onHover(label); }}
      onPointerOut={() => onHover(null)}
      onClick={(e) => { e.stopPropagation(); navigate(`/notes?category=${categoryId}`); }}
    >
      <boxGeometry args={size} />
      <meshStandardMaterial
        color={isHovered ? hoverColor : color}
        metalness={0.3}
        roughness={0.7}
      />
    </mesh>
  );
}

function PCB() {
  return (
    <mesh position={[0, -0.05, 0]}>
      <boxGeometry args={[6, 0.1, 5]} />
      <meshStandardMaterial color="#1a5c2a" metalness={0.1} roughness={0.9} />
    </mesh>
  );
}

function CPUSocket() {
  return (
    <group position={[0, 0.1, 0]}>
      <mesh>
        <boxGeometry args={[1.2, 0.15, 1.2]} />
        <meshStandardMaterial color="#333" metalness={0.5} roughness={0.5} />
      </mesh>
      <mesh position={[0, 0.12, 0]}>
        <boxGeometry args={[0.9, 0.08, 0.9]} />
        <meshStandardMaterial color="#555" metalness={0.8} roughness={0.3} />
      </mesh>
    </group>
  );
}

function RAMSlots() {
  return (
    <group position={[1.8, 0.1, 0]}>
      {[0, 0.35, 0.7, 1.05].map((offset, i) => (
        <mesh key={i} position={[0, 0.2, -0.8 + offset]}>
          <boxGeometry args={[0.12, 0.5, 0.25]} />
          <meshStandardMaterial color="#1a1a2e" metalness={0.4} roughness={0.6} />
        </mesh>
      ))}
    </group>
  );
}

function PCIeSlots() {
  return (
    <group position={[-0.5, 0.08, 1.2]}>
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[2.5, 0.15, 0.2]} />
        <meshStandardMaterial color="#2d2d2d" metalness={0.3} roughness={0.7} />
      </mesh>
      <mesh position={[0, 0, 0.5]}>
        <boxGeometry args={[1.5, 0.12, 0.15]} />
        <meshStandardMaterial color="#2d2d2d" metalness={0.3} roughness={0.7} />
      </mesh>
      <mesh position={[0, 0, 0.9]}>
        <boxGeometry args={[1.0, 0.1, 0.12]} />
        <meshStandardMaterial color="#2d2d2d" metalness={0.3} roughness={0.7} />
      </mesh>
    </group>
  );
}

function Chipset() {
  return (
    <mesh position={[-1.2, 0.12, 0.5]}>
      <boxGeometry args={[0.7, 0.12, 0.7]} />
      <meshStandardMaterial color="#1a1a1a" metalness={0.6} roughness={0.4} />
    </mesh>
  );
}

function VRMSection() {
  return (
    <group position={[-1.5, 0.1, -1]}>
      {[0, 0.3, 0.6, 0.9, 1.2, 1.5].map((offset, i) => (
        <mesh key={i} position={[offset, 0.1, 0]}>
          <cylinderGeometry args={[0.08, 0.08, 0.2, 8]} />
          <meshStandardMaterial color="#4a4a4a" metalness={0.7} roughness={0.3} />
        </mesh>
      ))}
      <mesh position={[0.75, 0.25, 0]}>
        <boxGeometry args={[1.8, 0.15, 0.4]} />
        <meshStandardMaterial color="#666" metalness={0.8} roughness={0.2} />
      </mesh>
    </group>
  );
}

function M2Slot() {
  return (
    <group position={[0.5, 0.08, -1.5]}>
      <mesh>
        <boxGeometry args={[1.8, 0.05, 0.3]} />
        <meshStandardMaterial color="#2a2a2a" metalness={0.4} roughness={0.6} />
      </mesh>
      <mesh position={[0.8, 0.04, 0]}>
        <cylinderGeometry args={[0.04, 0.04, 0.08, 8]} />
        <meshStandardMaterial color="#888" metalness={0.9} roughness={0.1} />
      </mesh>
    </group>
  );
}

function IOShield() {
  return (
    <mesh position={[-2.8, 0.5, 0]}>
      <boxGeometry args={[0.15, 1.2, 2.5]} />
      <meshStandardMaterial color="#444" metalness={0.7} roughness={0.3} />
    </mesh>
  );
}

function Capacitors() {
  const positions: [number, number, number][] = [
    [-0.8, 0.15, -1.8],
    [-0.4, 0.15, -1.8],
    [0, 0.15, -1.8],
    [1.2, 0.15, -1.8],
    [1.6, 0.15, -1.8],
  ];
  return (
    <group>
      {positions.map((pos, i) => (
        <mesh key={i} position={pos}>
          <cylinderGeometry args={[0.06, 0.06, 0.25, 12]} />
          <meshStandardMaterial color="#1a1a3a" metalness={0.5} roughness={0.5} />
        </mesh>
      ))}
    </group>
  );
}

function MotherboardScene() {
  const [hoveredPart, setHoveredPart] = useState<string | null>(null);
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.1) * 0.05;
    }
  });

  const parts: { position: [number, number, number]; size: [number, number, number]; color: string; hoverColor: string; label: string; categoryId: string }[] = [
    { position: [0, 0.35, 0], size: [1.3, 0.3, 1.3], color: '#555', hoverColor: '#ff6b35', label: 'Процессор (CPU)', categoryId: 'equipment-cpu' },
    { position: [1.8, 0.55, 0], size: [0.3, 0.7, 1.5], color: '#1a1a4e', hoverColor: '#4ecdc4', label: 'Оперативная память (RAM)', categoryId: 'equipment-ram' },
    { position: [-0.5, 0.25, 1.2], size: [2.8, 0.3, 1.5], color: '#2d2d2d', hoverColor: '#ffe66d', label: 'Слоты PCIe', categoryId: 'equipment-motherboard' },
    { position: [-1.2, 0.25, 0.5], size: [0.9, 0.25, 0.9], color: '#1a1a1a', hoverColor: '#a8e6cf', label: 'Чипсет', categoryId: 'equipment-motherboard' },
    { position: [-0.75, 0.35, -1], size: [2, 0.4, 0.6], color: '#4a4a4a', hoverColor: '#ff8a5c', label: 'VRM (питание)', categoryId: 'equipment-motherboard' },
    { position: [0.5, 0.15, -1.5], size: [2, 0.15, 0.4], color: '#2a2a2a', hoverColor: '#7ec8e3', label: 'M.2 накопитель', categoryId: 'equipment-storage' },
    { position: [-2.8, 0.5, 0], size: [0.3, 1.3, 2.7], color: '#444', hoverColor: '#c9b1ff', label: 'Задняя панель I/O', categoryId: 'equipment-motherboard' },
  ];

  return (
    <group ref={groupRef} rotation={[-0.3, 0.5, 0]}>
      <PCB />
      <CPUSocket />
      <RAMSlots />
      <PCIeSlots />
      <Chipset />
      <VRMSection />
      <M2Slot />
      <IOShield />
      <Capacitors />

      {parts.map((part, i) => (
        <ComponentPart
          key={i}
          position={part.position}
          size={part.size}
          color={part.color}
          hoverColor={part.hoverColor}
          label={part.label}
          categoryId={part.categoryId}
          onHover={setHoveredPart}
          isHovered={hoveredPart === part.label}
        />
      ))}

      {hoveredPart && (
        <Html position={[0, 2, 0]} center>
          <div className="bg-slate-900 text-white px-3 py-1.5 rounded-lg text-sm whitespace-nowrap shadow-lg">
            {hoveredPart}
            <div className="text-xs text-slate-400 mt-0.5">Нажмите для подробностей</div>
          </div>
        </Html>
      )}
    </group>
  );
}

export default function Motherboard3D() {
  return (
    <div className="w-full h-[500px] rounded-xl border border-slate-200 bg-gradient-to-b from-slate-50 to-white overflow-hidden">
      <Canvas camera={{ position: [5, 4, 5], fov: 45 }}>
        <Suspense fallback={null}>
          <ambientLight intensity={0.6} />
          <directionalLight position={[5, 8, 5]} intensity={0.8} castShadow />
          <directionalLight position={[-3, 4, -3]} intensity={0.3} />
          <pointLight position={[0, 3, 0]} intensity={0.4} />
          <MotherboardScene />
          <OrbitControls
            enablePan={false}
            minDistance={4}
            maxDistance={12}
            autoRotate
            autoRotateSpeed={0.5}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}
