import { useNavigate } from 'react-router-dom';
import { HiArrowRight } from 'react-icons/hi2';
import { FadeIn } from '../../components/animations/FadeIn';
import { GradientButton } from '../../components/buttons/GradientButton';
import { AnimatedBlobs } from '../../components/animations/AnimatedBlobs';

export function CTASection() {
  const navigate = useNavigate();
  return (
    <section className="relative overflow-hidden py-32">
      <AnimatedBlobs />
      <FadeIn className="relative z-10 mx-auto max-w-3xl px-6 text-center">
        <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
          Start your first watch party in seconds
        </h2>
        <p className="mt-5 text-lg text-zinc-400">
          No downloads, no accounts required. Just a room code and a video.
        </p>
        <div className="mt-9 flex justify-center">
          <GradientButton size="lg" icon={<HiArrowRight />} onClick={() => navigate('/create')}>
            Create a Room — it's free
          </GradientButton>
        </div>
      </FadeIn>
    </section>
  );
}
