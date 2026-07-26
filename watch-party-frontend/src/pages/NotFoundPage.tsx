import { useNavigate } from 'react-router-dom';
import { HiOutlineFaceFrown } from 'react-icons/hi2';
import { EmptyState } from '../components/dashboard/EmptyState';
import { GradientButton } from '../components/buttons/GradientButton';
import { AnimatedBlobs } from '../components/animations/AnimatedBlobs';

export function NotFoundPage() {
  const navigate = useNavigate();
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-bg">
      <AnimatedBlobs />
      <div className="relative z-10">
        <EmptyState
          icon={<HiOutlineFaceFrown />}
          title="404 — Page Not Found"
          description="The page you're looking for doesn't exist or has been moved."
          action={<GradientButton onClick={() => navigate('/')}>Back to Home</GradientButton>}
        />
      </div>
    </div>
  );
}
