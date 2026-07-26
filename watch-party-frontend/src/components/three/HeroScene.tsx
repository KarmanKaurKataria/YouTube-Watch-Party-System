import { useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Float, PerspectiveCamera } from '@react-three/drei';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import type { Group } from 'three';
import { FloatingPlayButton } from './FloatingPlayButton';
import { ParticleField } from './ParticleField';
import { GlassSphere } from './GlassSphere';
import { GridFloor } from './GridFloor';
import { ConnectionLines } from './ConnectionLines';
import { useMousePosition } from '../../hooks/useMousePosition';

function CameraRig() {
  const mouse = useMousePosition();
  const { camera } = useThree();

  useFrame(() => {
    camera.position.x += (mouse.x * 1.4 - camera.position.x) * 0.04;
    camera.position.y += (mouse.y * 0.8 + 0.6 - camera.position.y) * 0.04;
    camera.lookAt(0, 0, 0);
  });

  return null;
}

function SceneContents() {
  const groupRef = useRef<Group>(null);

  return (
    <group ref={groupRef}>
      <ambientLight intensity={0.4} />
      <pointLight position={[5, 5, 5]} intensity={40} color="#6C63FF" />
      <pointLight position={[-5, -2, -5]} intensity={30} color="#00E5FF" />
      <spotLight position={[0, 6, 2]} angle={0.4} intensity={20} color="#8B5CF6" penumbra={1} />

      <Float speed={1.4} rotationIntensity={0.3} floatIntensity={0.6}>
        <FloatingPlayButton />
      </Float>

      <ConnectionLines />
      <ParticleField />

      <GlassSphere position={[-3.5, 1, -1]} color="#6C63FF" scale={1.1} speed={0.8} />
      <GlassSphere position={[3.8, -0.5, -2]} color="#00E5FF" scale={0.9} speed={1.1} />
      <GlassSphere position={[2.6, 1.8, 1.5]} color="#8B5CF6" scale={0.7} speed={1.3} />
      <GlassSphere position={[-2.8, -1.4, 1.8]} color="#00E5FF" scale={0.55} speed={0.9} />

      <GridFloor />
    </group>
  );
}

/**
 * Full interactive hero scene: floating play button, orbiting particles,
 * glass "room portal" spheres, animated WebSocket connection lines, a
 * perspective grid floor, and mouse-driven camera parallax — all bloom-lit.
 */
export function HeroScene() {
  return (
    <Canvas
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true }}
      className="!absolute inset-0"
    >
      <PerspectiveCamera makeDefault position={[0, 0.6, 9]} fov={45} />
      <CameraRig />
      <SceneContents />
      <Environment preset="city" />
      <EffectComposer>
        <Bloom intensity={0.9} luminanceThreshold={0.15} luminanceSmoothing={0.9} mipmapBlur />
      </EffectComposer>
    </Canvas>
  );
}
