import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { RoundedBox } from '@react-three/drei';
import type { Mesh } from 'three';

/**
 * The centerpiece 3D object: a glowing YouTube-style play button that
 * gently bobs and rotates, reacting subtly to time rather than being static.
 */
export function FloatingPlayButton() {
  const groupRef = useRef<Mesh>(null);

  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    const t = clock.getElapsedTime();
    groupRef.current.position.y = Math.sin(t * 0.8) * 0.25;
    groupRef.current.rotation.y = Math.sin(t * 0.3) * 0.35;
  });

  return (
    <group ref={groupRef as any} position={[0, 0, 0]}>
      <RoundedBox args={[2.6, 1.8, 0.5]} radius={0.35} smoothness={8}>
        <meshPhysicalMaterial
          color="#FF0033"
          emissive="#FF0033"
          emissiveIntensity={0.65}
          roughness={0.25}
          metalness={0.1}
          clearcoat={1}
          clearcoatRoughness={0.15}
        />
      </RoundedBox>
      <mesh position={[0.15, 0, 0.3]}>
        <coneGeometry args={[0.42, 0.75, 3]} />
        <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={0.3} />
      </mesh>
    </group>
  );
}
