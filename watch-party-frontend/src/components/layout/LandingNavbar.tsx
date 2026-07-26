import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { HiOutlinePlayCircle, HiBars3, HiXMark } from 'react-icons/hi2';
import { FaGithub } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import { GradientButton } from '../buttons/GradientButton';
import { cn } from '../../utils/cn';

const NAV_LINKS = [
  { label: 'Features', href: '#features' },
  { label: 'Architecture', href: '#architecture' },
  { label: 'Tech Stack', href: '#tech-stack' },
  { label: 'Demo', href: '#demo' },
];

export function LandingNavbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        scrolled ? 'glass border-b border-border py-3' : 'py-5'
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6">
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-primary text-white shadow-glow">
            <HiOutlinePlayCircle className="text-xl" />
          </div>
          <span className="text-lg font-semibold tracking-tight text-white">WatchParty</span>
        </div>

        <nav className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className="text-sm text-zinc-400 transition-colors hover:text-white">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-border text-zinc-400 transition-colors hover:border-primary/50 hover:text-white"
            aria-label="GitHub repository"
          >
            <FaGithub />
          </a>
          <GradientButton size="sm" onClick={() => navigate('/create')}>
            Get Started
          </GradientButton>
        </div>

        <button
          className="text-2xl text-white md:hidden"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <HiXMark /> : <HiBars3 />}
        </button>
      </div>

      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="glass mt-3 flex flex-col gap-4 border-t border-border px-6 py-5 md:hidden"
        >
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className="text-sm text-zinc-300" onClick={() => setMobileOpen(false)}>
              {link.label}
            </a>
          ))}
          <GradientButton size="sm" onClick={() => navigate('/create')}>
            Get Started
          </GradientButton>
        </motion.div>
      )}
    </motion.header>
  );
}
