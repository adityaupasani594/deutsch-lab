import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';

const NAV_ITEMS = [
  { label: 'Theory', href: '/theory', icon: '📚' },
  { label: 'Lab', href: '/lab', icon: '⚗️' },
  { label: 'Quiz', href: '/quiz', icon: '🧠' },
  { label: 'Report', href: '/report', icon: '📊' },
  { label: 'Certificate', href: '/certificate', icon: '🎓' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 print:hidden`}
      style={{
        background: scrolled ? 'rgba(2,4,8,0.92)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(0,229,255,0.1)' : 'none',
      }}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-8 h-8 relative">
            <svg viewBox="0 0 32 32" className="w-full h-full">
              <circle cx="16" cy="16" r="6" fill="none" stroke="#00e5ff" strokeWidth="1.5"
                className="animate-pulse-cyan" />
              <ellipse cx="16" cy="16" rx="14" ry="6" fill="none" stroke="rgba(0,229,255,0.4)"
                strokeWidth="1" transform="rotate(-30 16 16)" />
              <ellipse cx="16" cy="16" rx="14" ry="6" fill="none" stroke="rgba(184,79,255,0.4)"
                strokeWidth="1" transform="rotate(30 16 16)" />
              <circle cx="16" cy="10" r="2" fill="#00e5ff" />
            </svg>
          </div>
          <span className="font-display text-sm tracking-widest text-white uppercase">
            Deutsch<span className="text-[#00e5ff]">Lab</span>
          </span>
        </Link>

        {/* Nav links */}
        <div className="hidden md:flex items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const isActive = location.pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                to={item.href}
                className="relative px-4 py-2 font-display text-xs tracking-widest uppercase transition-all duration-300 group"
                style={{ color: isActive ? '#00e5ff' : '#7ab3cc' }}
              >
                <span className="relative z-10">{item.label}</span>
                {isActive && (
                  <motion.div
                    layoutId="nav-indicator"
                    className="absolute inset-0 rounded"
                    style={{ background: 'rgba(0,229,255,0.08)', border: '1px solid rgba(0,229,255,0.3)' }}
                    transition={{ type: 'spring', bounce: 0.2, duration: 0.4 }}
                  />
                )}
              </Link>
            );
          })}
        </div>

        {/* CTA */}
        <Link to="/lab" className="btn-outline-quantum hidden md:block text-xs py-2 px-4">
          ⚡ Run Circuit
        </Link>
      </div>
    </motion.nav>
  );
}
