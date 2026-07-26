import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { SIDEBAR_ITEMS } from '../../constants/nav';
import { useUIStore } from '../../store/useUIStore';
import { cn } from '../../utils/cn';

export function Sidebar() {
  const isSidebarOpen = useUIStore((s) => s.isSidebarOpen);

  return (
    <motion.aside
      animate={{ width: isSidebarOpen ? 240 : 76 }}
      transition={{ duration: 0.25, ease: 'easeInOut' }}
      className="glass sticky top-16 hidden h-[calc(100vh-4rem)] flex-shrink-0 flex-col border-r border-border py-6 md:flex"
    >
      <nav className="flex flex-col gap-1 px-3">
        {SIDEBAR_ITEMS.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === '/room'}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-zinc-400 transition-colors hover:bg-white/5 hover:text-white focus-ring',
                isActive && 'bg-primary/10 text-primary'
              )
            }
          >
            <item.icon className="flex-shrink-0 text-lg" />
            {isSidebarOpen && <span className="truncate">{item.label}</span>}
          </NavLink>
        ))}
      </nav>
    </motion.aside>
  );
}
