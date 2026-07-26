import { Grid } from '@react-three/drei';

/** Animated perspective grid floor grounding the scene, Vercel/Linear-style. */
export function GridFloor() {
  return (
    <Grid
      position={[0, -2.6, 0]}
      args={[40, 40]}
      cellSize={0.6}
      cellThickness={0.5}
      cellColor="#25262d"
      sectionSize={3}
      sectionThickness={1}
      sectionColor="#6C63FF"
      fadeDistance={18}
      fadeStrength={1.5}
      infiniteGrid
    />
  );
}
