import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import type { Mesh } from 'three';

interface GlassSphereProps {
  position: [number, number, number];
  scale?: number;
  color?: string;
  speed?: number;
}

/** A single translucent "room portal" sphere floating in the hero scene. */
export function GlassSphere({ position, scale = 1, color = '#6C63FF', speed = 1 }: GlassSphereProps) {
  const ref = useRef<Mesh>(null);
  const offset = useRef(Math.random() * Math.PI * 2).current;

  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.getElapsedTime() * speed + offset;
    ref.current.position.y = position[1] + Math.sin(t) * 0.4;
    ref.current.rotation.y = t * 0.3;
  });

  return (
    <mesh ref={ref} position={position} scale={scale}>
      <icosahedronGeometry args={[0.6, 1]} />
      <meshPhysicalMaterial
        color={color}
        roughness={0.05}
        metalness={0}
        transmission={0.9}
        thickness={1.2}
        ior={1.4}
        clearcoat={1}
        emissive={color}
        emissiveIntensity={0.15}
      />
    </mesh>
  );
}
