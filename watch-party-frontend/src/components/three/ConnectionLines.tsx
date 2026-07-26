import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Line } from '@react-three/drei';
import * as THREE from 'three';

interface ConnectionLinesProps {
  nodeCount?: number;
  radius?: number;
}

/**
 * Animated lines connecting the central play button to orbiting nodes —
 * a visual metaphor for WebSocket connections fanning out to participants.
 */
export function ConnectionLines({ nodeCount = 8, radius = 4.2 }: ConnectionLinesProps) {
  const groupRef = useRef<THREE.Group>(null);

  const nodePositions = useMemo(() => {
    return Array.from({ length: nodeCount }, (_, i) => {
      const angle = (i / nodeCount) * Math.PI * 2;
      return new THREE.Vector3(Math.cos(angle) * radius, Math.sin(angle * 1.5) * 1.2, Math.sin(angle) * radius);
    });
  }, [nodeCount, radius]);

  useFrame((_, delta) => {
    if (groupRef.current) groupRef.current.rotation.y += delta * 0.06;
  });

  return (
    <group ref={groupRef}>
      {nodePositions.map((pos, i) => (
        <group key={i}>
          <Line points={[new THREE.Vector3(0, 0, 0), pos]} color="#00E5FF" transparent opacity={0.25} lineWidth={1} />
          <mesh position={pos}>
            <sphereGeometry args={[0.06, 16, 16]} />
            <meshStandardMaterial color="#00E5FF" emissive="#00E5FF" emissiveIntensity={1} />
          </mesh>
        </group>
      ))}
    </group>
  );
}
