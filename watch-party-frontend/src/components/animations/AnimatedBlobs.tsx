export function AnimatedBlobs() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="animate-blob absolute -left-20 top-10 h-96 w-96 rounded-full bg-primary/25 blur-[110px]" />
      <div className="animate-blob absolute right-0 top-1/3 h-80 w-80 rounded-full bg-accent/20 blur-[110px] [animation-delay:3s]" />
      <div className="animate-blob absolute bottom-0 left-1/3 h-96 w-96 rounded-full bg-secondary/20 blur-[110px] [animation-delay:6s]" />
    </div>
  );
}
