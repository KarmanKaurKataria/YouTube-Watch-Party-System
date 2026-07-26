export interface TechStackItem {
  name: string;
  category: string;
}

export const TECH_STACK: TechStackItem[] = [
  { name: 'React', category: 'UI Library' },
  { name: 'TypeScript', category: 'Language' },
  { name: 'Vite', category: 'Build Tool' },
  { name: 'TailwindCSS', category: 'Styling' },
  { name: 'Framer Motion', category: 'Animation' },
  { name: 'Three.js', category: '3D Engine' },
  { name: 'React Three Fiber', category: '3D Renderer' },
  { name: 'Socket.IO', category: 'Realtime' },
  { name: 'Zustand', category: 'State' },
  { name: 'Node.js', category: 'Runtime' },
  { name: 'Express', category: 'Backend' },
  { name: 'PostgreSQL', category: 'Database' },
];
