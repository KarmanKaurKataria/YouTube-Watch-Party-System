import { HiOutlinePlayCircle } from 'react-icons/hi2';
import { FaGithub, FaTwitter, FaDiscord } from 'react-icons/fa';

export function FooterSection() {
  return (
    <footer className="relative border-t border-border py-12">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 sm:flex-row">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-primary text-white">
            <HiOutlinePlayCircle />
          </div>
          <span className="font-semibold text-white">WatchParty</span>
          <span className="ml-2 text-xs text-zinc-600">© {new Date().getFullYear()}</span>
        </div>

        <div className="flex gap-5 text-lg text-zinc-500">
          <a href="https://github.com" target="_blank" rel="noreferrer" className="hover:text-white" aria-label="GitHub">
            <FaGithub />
          </a>
          <a href="#" className="hover:text-white" aria-label="Twitter">
            <FaTwitter />
          </a>
          <a href="#" className="hover:text-white" aria-label="Discord">
            <FaDiscord />
          </a>
        </div>
      </div>
    </footer>
  );
}
