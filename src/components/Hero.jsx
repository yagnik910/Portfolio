import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowDown,
  ArrowRight,
  Code2,
  Database,
  Github,
  Instagram,
  Layers,
  Linkedin,
  Server,
  ShieldCheck,
  Sparkles,
  Twitter,
  Zap,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const FLOATING_BADGES = [
  { label: 'HTML5', skillTarget: 'HTML5', color: '#E34F26', bg: '#FFF1EC', top: '22%', left: '-6%' },
  { label: 'CSS3', skillTarget: 'CSS3', color: '#1572B6', bg: '#EFF6FF', top: '22%', right: '-5%' },
  { label: 'Tailwind CSS', skillTarget: 'Tailwind CSS', color: '#0EA5E9', bg: '#F0F9FF', top: '50%', left: '-8%' },
  { label: 'Node.js', skillTarget: 'Node.js / Express Workflows', color: '#16A34A', bg: '#F0FDF4', top: '50%', right: '-6%' },
  { label: 'JavaScript', skillTarget: 'JavaScript', color: '#CA8A04', bg: '#FEFCE8', bottom: '12%', right: '-2%' },
  { label: 'GitHub', href: 'https://github.com/yagnik910', color: '#171923', bg: '#F1F5F9', bottom: '-2%', right: '20%' },
];

const STACK_TABS = [
  { id: 'ui', label: 'Frontend UI', file: 'clean-ui.tsx' },
  { id: 'api', label: 'Backend API', file: 'server.js' },
  { id: 'db', label: 'Supabase & Auth', file: 'auth.ts' },
];

function SocialIcon({ name }) {
  switch (name) {
    case 'GitHub':
      return <Github className="w-4 h-4" />;
    case 'LinkedIn':
      return <Linkedin className="w-4 h-4" />;
    case 'Instagram':
      return <Instagram className="w-4 h-4" />;
    case 'X':
      return <Twitter className="w-4 h-4" />;
    default:
      return null;
  }
}

export default function Hero({
  onJumpToContact,
  onJumpToProjects,
  onSelectSkill,
}) {
  const [stackTab, setStackTab] = useState('ui');

  const activeFile = STACK_TABS.find((t) => t.id === stackTab)?.file || 'clean-ui.tsx';

  return (
    <section
      id="home"
      className="relative min-h-screen pt-28 pb-16 flex flex-col justify-center overflow-hidden bg-white"
    >
      {/* Subtle Decorative Grid & Soft Colorful Gradient Circles */}
      <div className="absolute inset-0 bg-light-grid opacity-80 pointer-events-none" />
      <div
        className="absolute -top-24 -left-24 w-[440px] h-[440px] rounded-full blur-[110px] opacity-35 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #635BFF 0%, transparent 70%)' }}
      />
      <div
        className="absolute top-20 -right-20 w-[420px] h-[420px] rounded-full blur-[110px] opacity-35 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #F9A8D4 0%, transparent 70%)' }}
      />
      <div
        className="absolute bottom-0 left-1/3 w-[380px] h-[380px] rounded-full blur-[110px] opacity-30 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #FDBA74 0%, transparent 70%)' }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Copy Column */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 text-left"
          >
            {/* Clickable Availability Badge */}
            <button
              type="button"
              onClick={onJumpToContact}
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#F0FDF4] hover:bg-[#DCFCE7] border border-[#16A34A]/25 mb-6 transition-colors cursor-pointer"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#16A34A] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#16A34A]" />
              </span>
              <span className="font-mono text-[11px] font-semibold tracking-widest text-[#16A34A] uppercase">
                {PROFILE.heroBadge}
              </span>
            </button>

            {/* Main Heading */}
            <h1 className="font-display text-4xl sm:text-5xl xl:text-[56px] font-bold tracking-[-0.025em] text-[#171923] leading-[1.1]">
              {PROFILE.heroGreeting}
            </h1>

            {/* Second Heading with Gradient Highlight */}
            <h2 className="font-display text-2xl sm:text-3xl xl:text-[36px] font-bold tracking-[-0.02em] text-[#171923] leading-[1.2] mt-3">
              I Build{' '}
              <span className="animated-gradient-text">Digital Experiences</span>{' '}
              That Make an Impact.
            </h2>

            {/* Description */}
            <p className="mt-5 text-base sm:text-[17px] text-[#667085] leading-relaxed max-w-xl">
              {PROFILE.heroDescription}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => onJumpToProjects('All')}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-[#635BFF] via-[#7A5AF8] to-[#3182F6] hover:shadow-glow hover:-translate-y-0.5 transition-all duration-200"
              >
                <span>Explore My Work</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onJumpToContact}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-semibold text-[#171923] bg-white border border-[#E8EAF0] hover:border-[#635BFF]/45 hover:bg-[#F7F8FC] hover:-translate-y-0.5 transition-all duration-200 shadow-sm"
              >
                <span>Let&apos;s Connect</span>
              </button>
            </div>

            {/* Social Links */}
            <div className="mt-8 flex items-center gap-3">
              <span className="font-mono text-xs uppercase tracking-wider text-[#667085] mr-1">
                Find me on
              </span>
              {PROFILE.socials.map((soc) => (
                <a
                  key={soc.name}
                  href={soc.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={soc.name}
                  title={`${soc.name} (${soc.handle})`}
                  className="w-10 h-10 rounded-full bg-white border border-[#E8EAF0] flex items-center justify-center text-[#667085] hover:text-[#635BFF] hover:border-[#635BFF]/50 hover:-translate-y-0.5 shadow-sm transition-all duration-200"
                >
                  <SocialIcon name={soc.name} />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Right Composition Column: Interactive Full-Stack Studio Illustration */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 relative flex items-center justify-center py-8 sm:py-10"
          >
            <div className="relative w-full max-w-[490px] sm:aspect-square pt-16 pb-6 sm:py-0 flex items-center justify-center">
              {/* Soft Decorative Gradient Orbit Rings */}
              <div className="absolute inset-6 rounded-full border border-dashed border-[#635BFF]/20 pointer-events-none" />
              <div className="absolute inset-14 rounded-full bg-gradient-to-tr from-[#635BFF]/10 via-[#F9A8D4]/20 to-[#FDBA74]/20 blur-md pointer-events-none" />

              {/* Main Interactive Full-Stack Studio Card */}
              <div className="relative z-10 w-[92%] sm:w-[82%] bg-white rounded-3xl border border-[#E8EAF0] shadow-card-hover p-5 sm:p-6">
                {/* Browser Top Bar */}
                <div className="flex items-center justify-between pb-4 border-b border-[#E8EAF0]">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#F9A8D4]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#FDBA74]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#16A34A]/70" />
                  </div>
                  <a
                    href="#projects"
                    className="font-mono text-[11px] text-[#667085] hover:text-[#635BFF] bg-[#F7F8FC] px-2.5 py-1 rounded-full border border-[#E8EAF0] transition-colors"
                  >
                    yagnik.dev/stack
                  </a>
                </div>

                {/* Developer Identity + Interactive Stack Switcher */}
                <div className="mt-4 rounded-2xl bg-[#F7F8FC] border border-[#E8EAF0] p-4 sm:p-5 relative overflow-hidden">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-br from-[#635BFF] via-[#8B5CF6] to-[#3182F6] flex items-center justify-center text-white font-display text-xl sm:text-2xl font-bold shadow-glow shrink-0">
                      YC
                    </div>
                    <div className="min-w-0">
                      <div className="font-display font-bold text-[#171923] text-base">
                        Yagnik Chaklasiya
                      </div>
                      <div className="text-xs text-[#667085] mt-0.5">
                        Full-Stack Developer · Diploma CS
                      </div>
                      <div className="mt-2 inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-white border border-[#E8EAF0] font-mono text-[10px] text-[#635BFF] font-medium">
                        <Code2 className="w-3 h-3" />
                        <span>{activeFile}</span>
                      </div>
                    </div>
                  </div>

                  {/* Interactive Stack Layer Tabs */}
                  <div
                    className="mt-4 grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-white border border-[#E8EAF0]"
                    role="tablist"
                    aria-label="Inspect full-stack layer"
                  >
                    {STACK_TABS.map((tab) => {
                      const active = stackTab === tab.id;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => setStackTab(tab.id)}
                          className={`py-1.5 px-2 rounded-lg text-[10px] sm:text-[11px] font-semibold transition-all ${
                            active
                              ? 'bg-[#635BFF] text-white shadow-sm'
                              : 'text-[#667085] hover:text-[#171923]'
                          }`}
                        >
                          {tab.label}
                        </button>
                      );
                    })}
                  </div>

                  {/* Dynamic Layer Preview Content */}
                  {stackTab === 'ui' && (
                    <div className="mt-3 grid grid-cols-12 gap-2.5">
                      <div className="col-span-7 h-20 rounded-xl bg-white border border-[#E8EAF0] p-3 flex flex-col justify-between">
                        <div className="flex items-center justify-between">
                          <span className="w-12 h-2 rounded-full bg-[#635BFF]/25" />
                          <span className="w-5 h-2 rounded-full bg-[#16A34A]/30" />
                        </div>
                        <div className="space-y-1.5">
                          <div className="w-full h-2 rounded-full bg-[#E8EAF0]" />
                          <div className="w-3/4 h-2 rounded-full bg-[#E8EAF0]" />
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => onJumpToProjects('All')}
                        className="col-span-5 h-20 rounded-xl bg-gradient-to-br from-[#635BFF] to-[#8B5CF6] p-3 text-white flex flex-col justify-between text-left hover:opacity-95 transition-opacity"
                      >
                        <Layers className="w-4 h-4 opacity-90" />
                        <div className="font-mono text-[10px] opacity-95">
                          Responsive UI →
                        </div>
                      </button>
                    </div>
                  )}

                  {stackTab === 'api' && (
                    <div className="mt-3 space-y-2">
                      <div className="h-10 rounded-xl bg-white border border-[#E8EAF0] px-3 flex items-center justify-between font-mono text-[10px]">
                        <span className="text-[#635BFF] font-bold">POST /api/request</span>
                        <span className="inline-flex items-center gap-1 text-[#16A34A] font-semibold">
                          <Zap className="w-3 h-3" /> 202 OK
                        </span>
                      </div>
                      <div className="h-8 rounded-xl bg-white border border-[#E8EAF0] px-3 flex items-center gap-2 text-[11px] text-[#667085]">
                        <Server className="w-3.5 h-3.5 text-[#8B5CF6]" />
                        <span>Node.js · Express · REST APIs</span>
                      </div>
                    </div>
                  )}

                  {stackTab === 'db' && (
                    <div className="mt-3 space-y-2">
                      <div className="h-10 rounded-xl bg-white border border-[#E8EAF0] px-3 flex items-center justify-between font-mono text-[10px]">
                        <span className="inline-flex items-center gap-1.5 text-[#171923] font-semibold">
                          <Database className="w-3.5 h-3.5 text-[#3182F6]" />
                          Supabase Client
                        </span>
                        <span className="text-[#16A34A] font-semibold">Connected</span>
                      </div>
                      <div className="h-8 rounded-xl bg-white border border-[#E8EAF0] px-3 flex items-center gap-2 text-[11px] text-[#667085]">
                        <ShieldCheck className="w-3.5 h-3.5 text-[#16A34A]" />
                        <span>Auth Sessions · Tables · Storage</span>
                      </div>
                    </div>
                  )}

                  {/* Color Swatch Strip */}
                  <div className="mt-3 flex items-center justify-between bg-white rounded-xl border border-[#E8EAF0] px-3 py-2">
                    <span className="font-mono text-[10px] text-[#667085]">
                      full-stack-tokens
                    </span>
                    <div className="flex items-center gap-1.5">
                      <span className="w-3 h-3 rounded-full bg-[#635BFF]" />
                      <span className="w-3 h-3 rounded-full bg-[#8B5CF6]" />
                      <span className="w-3 h-3 rounded-full bg-[#3182F6]" />
                      <span className="w-3 h-3 rounded-full bg-[#F9A8D4]" />
                      <span className="w-3 h-3 rounded-full bg-[#FDBA74]" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Interactive Floating Info Cards */}
              <motion.button
                type="button"
                onClick={() => onJumpToProjects('All')}
                animate={{ y: [0, -7, 0] }}
                transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute top-0 left-1 sm:-top-3 sm:left-4 z-20 bg-white border border-[#E8EAF0] hover:border-[#635BFF]/50 shadow-card rounded-2xl px-3 sm:px-3.5 py-2 sm:py-2.5 flex items-center gap-2 sm:gap-2.5 text-left transition-colors cursor-pointer"
              >
                <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-[#EEF2FF] text-[#635BFF] flex items-center justify-center font-display font-bold text-xs">
                  8+
                </span>
                <div>
                  <div className="text-[11px] sm:text-xs font-bold text-[#171923]">
                    8+ Projects Built
                  </div>
                  <div className="text-[10px] text-[#667085]">Live Web Apps</div>
                </div>
              </motion.button>

              <motion.a
                href="#about"
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
                className="absolute top-1 right-1 sm:-top-2 sm:right-2 z-20 bg-white border border-[#E8EAF0] hover:border-[#8B5CF6]/50 shadow-card rounded-2xl px-3 sm:px-3.5 py-2 sm:py-2.5 flex items-center gap-1.5 sm:gap-2 transition-colors"
              >
                <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#8B5CF6]" />
                <span className="text-[11px] sm:text-xs font-semibold text-[#171923]">
                  Full-Stack Developer
                </span>
              </motion.a>

              <motion.a
                href="#experience"
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
                className="hidden sm:flex absolute -bottom-2 left-4 sm:left-8 z-20 bg-white border border-[#E8EAF0] hover:border-[#16A34A]/50 shadow-card rounded-2xl px-3.5 py-2 items-center gap-2 transition-colors"
              >
                <span className="w-2 h-2 rounded-full bg-[#16A34A]" />
                <span className="text-xs font-semibold text-[#171923]">
                  Always Learning
                </span>
              </motion.a>

              {/* Clickable Floating Technology Badges */}
              {FLOATING_BADGES.map((badge, i) =>
                badge.href ? (
                  <motion.a
                    key={badge.label}
                    href={badge.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    animate={{ y: [0, i % 2 === 0 ? -5 : 5, 0] }}
                    transition={{
                      duration: 3.6 + i * 0.35,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                    style={{
                      top: badge.top,
                      left: badge.left,
                      right: badge.right,
                      bottom: badge.bottom,
                      backgroundColor: badge.bg,
                      color: badge.color,
                    }}
                    className="hidden md:inline-flex absolute z-20 px-3 py-1 rounded-full border border-white shadow-sm hover:scale-105 font-mono text-[11px] font-semibold transition-transform"
                  >
                    {badge.label}
                  </motion.a>
                ) : (
                  <motion.button
                    key={badge.label}
                    type="button"
                    onClick={() => onSelectSkill?.(badge.skillTarget)}
                    animate={{ y: [0, i % 2 === 0 ? -5 : 5, 0] }}
                    transition={{
                      duration: 3.6 + i * 0.35,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                    style={{
                      top: badge.top,
                      left: badge.left,
                      right: badge.right,
                      bottom: badge.bottom,
                      backgroundColor: badge.bg,
                      color: badge.color,
                    }}
                    className="hidden md:inline-flex absolute z-20 px-3 py-1 rounded-full border border-white shadow-sm hover:scale-105 font-mono text-[11px] font-semibold transition-transform cursor-pointer"
                  >
                    {badge.label}
                  </motion.button>
                )
              )}
            </div>
          </motion.div>
        </div>

        {/* Subtle Scroll-Down Indicator */}
        <div className="mt-10 flex justify-center">
          <a
            href="#about"
            className="inline-flex flex-col items-center gap-1.5 text-xs font-mono text-[#667085] hover:text-[#635BFF] transition-colors group"
            aria-label="Scroll down to About section"
          >
            <span>Scroll to explore</span>
            <motion.span
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              className="w-7 h-7 rounded-full border border-[#E8EAF0] bg-white flex items-center justify-center group-hover:border-[#635BFF]/40"
            >
              <ArrowDown className="w-3.5 h-3.5" />
            </motion.span>
          </a>
        </div>
      </div>
    </section>
  );
}
