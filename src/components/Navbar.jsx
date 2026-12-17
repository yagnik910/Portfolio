import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { Download, FileText, Menu, MessageSquare, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({ onOpenResume, onDownloadResume, onJumpToContact }) {
  const [activeId, setActiveId] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 18);
      const offset = window.scrollY + 140;
      for (let i = NAV_ITEMS.length - 1; i >= 0; i--) {
        const el = document.getElementById(NAV_ITEMS[i].id);
        if (el && el.offsetTop <= offset) {
          setActiveId(NAV_ITEMS[i].id);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 border-b ${
        scrolled
          ? 'bg-white/85 backdrop-blur-xl border-[#E8EAF0] shadow-[0_4px_20px_-4px_rgba(23,25,35,0.06)]'
          : 'bg-white/70 backdrop-blur-md border-[#E8EAF0]/70'
      }`}
    >
      {/* Top Scroll Progress Indicator */}
      <motion.div
        className="h-[2.5px] bg-gradient-to-r from-[#635BFF] via-[#8B5CF6] to-[#3182F6] origin-left"
        style={{ scaleX }}
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-[72px] flex items-center justify-between gap-4">
        {/* Left Minimal Typography Brand */}
        <a
          href="#home"
          className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#171923] flex items-center gap-1 group"
          aria-label="Yagnik Chaklasiya Home"
        >
          <span>YAGNIK</span>
          <span className="text-[#635BFF] group-hover:scale-125 transition-transform inline-block">
            .
          </span>
        </a>

        {/* Center/Right Navigation */}
        <nav className="hidden lg:flex items-center gap-1" aria-label="Primary">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`relative px-3.5 py-2 text-sm font-medium rounded-full transition-colors ${
                  isActive
                    ? 'text-[#635BFF]'
                    : 'text-[#667085] hover:text-[#171923]'
                }`}
              >
                <span className="relative z-10">{item.label}</span>
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#635BFF]/[0.08]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="hidden lg:flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenResume}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-sm font-semibold text-[#667085] hover:text-[#171923] hover:bg-[#F7F8FC] transition-colors"
            title="Preview & Print CV"
          >
            <FileText className="w-4 h-4 text-[#635BFF]" />
            <span>View CV</span>
          </button>

          <a
            href={PROFILE.resumeUrl}
            download="Yagnik-Chaklasiya-Resume.docx"
            onClick={onDownloadResume}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold text-[#171923] bg-[#F7F8FC] hover:bg-[#EEF0F7] border border-[#E8EAF0] transition-all duration-200"
          >
            <Download className="w-4 h-4 text-[#635BFF]" />
            <span>Resume</span>
          </a>

          <button
            type="button"
            onClick={onJumpToContact}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-[#635BFF] to-[#8B5CF6] hover:shadow-glow hover:-translate-y-0.5 transition-all duration-200"
          >
            <MessageSquare className="w-4 h-4" />
            <span>Let&apos;s Talk</span>
          </button>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          className="lg:hidden p-2.5 rounded-xl bg-[#F7F8FC] border border-[#E8EAF0] text-[#171923] hover:border-[#635BFF]/40 transition-colors"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
        >
          <AnimatePresence mode="wait" initial={false}>
            {mobileOpen ? (
              <motion.span
                key="close"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.16 }}
                className="block"
              >
                <X className="w-5 h-5" />
              </motion.span>
            ) : (
              <motion.span
                key="menu"
                initial={{ rotate: 90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: -90, opacity: 0 }}
                transition={{ duration: 0.16 }}
                className="block"
              >
                <Menu className="w-5 h-5" />
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="lg:hidden overflow-hidden bg-white border-b border-[#E8EAF0]"
          >
            <div className="px-5 py-4 space-y-1.5">
              {NAV_ITEMS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => setMobileOpen(false)}
                    className={`block px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#635BFF]/10 text-[#635BFF]'
                        : 'text-[#667085] hover:bg-[#F7F8FC] hover:text-[#171923]'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}

              <div className="pt-3 mt-2 border-t border-[#E8EAF0] grid grid-cols-2 gap-2.5">
                <a
                  href={PROFILE.resumeUrl}
                  download="Yagnik-Chaklasiya-Resume.docx"
                  onClick={() => {
                    onDownloadResume?.();
                    setMobileOpen(false);
                  }}
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full text-sm font-semibold text-[#171923] bg-[#F7F8FC] border border-[#E8EAF0]"
                >
                  <Download className="w-4 h-4 text-[#635BFF]" />
                  <span>Resume</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onJumpToContact?.();
                  }}
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-[#635BFF] to-[#8B5CF6]"
                >
                  <span>Let&apos;s Talk</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
