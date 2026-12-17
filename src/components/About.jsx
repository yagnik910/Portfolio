import { motion } from 'framer-motion';
import {
  ArrowRight,
  Brain,
  Code,
  Download,
  FileText,
  Lightbulb,
  UserCheck,
} from 'lucide-react';
import { ABOUT, PROFILE } from '../data/portfolioData';

const CARD_ICONS = {
  Code,
  Lightbulb,
  Brain,
};

export default function About({ onOpenResume, onDownloadResume }) {
  return (
    <section id="about" className="py-24 bg-[#F7F8FC] border-y border-[#E8EAF0]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mb-14"
        >
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#635BFF]">
            About Me
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#171923] tracking-tight mt-2">
            {ABOUT.heading}
          </h2>
          <p className="text-base sm:text-lg text-[#667085] mt-2">
            {ABOUT.subtitle}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Bio + 3 Interactive Highlight Cards */}
          <div className="lg:col-span-7 space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
              className="bg-white rounded-3xl border border-[#E8EAF0] shadow-card p-7 sm:p-8 space-y-4"
            >
              {ABOUT.paragraphs.map((text, idx) => (
                <p
                  key={idx}
                  className="text-[15px] sm:text-base text-[#667085] leading-relaxed"
                >
                  {text}
                </p>
              ))}
            </motion.div>

            {/* 3 Clickable Info Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {ABOUT.highlights.map((card, idx) => {
                const Icon = CARD_ICONS[card.icon] || Code;
                return (
                  <motion.a
                    key={card.title}
                    href={card.href}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, delay: idx * 0.08 }}
                    className="group bg-white rounded-2xl border border-[#E8EAF0] p-5 shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
                  >
                    <div>
                      <div
                        className="w-11 h-11 rounded-xl flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110"
                        style={{ backgroundColor: card.bg, color: card.accent }}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <h3 className="font-display text-base font-bold text-[#171923]">
                        {card.title}
                      </h3>
                      <p className="text-sm text-[#667085] mt-1.5 leading-relaxed">
                        {card.description}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-[#E8EAF0] flex items-center gap-1 text-xs font-semibold text-[#635BFF]">
                      <span>{card.actionLabel}</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </div>
                  </motion.a>
                );
              })}
            </div>
          </div>

          {/* Right Personal Information Panel */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-5 bg-white rounded-3xl border border-[#E8EAF0] shadow-card p-7 sm:p-8"
          >
            <div className="flex items-center justify-between pb-5 border-b border-[#E8EAF0]">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#635BFF] to-[#8B5CF6] text-white flex items-center justify-center shadow-sm">
                  <UserCheck className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-[#171923]">
                    Personal Details
                  </h3>
                  <p className="text-xs text-[#667085]">Quick profile snapshot</p>
                </div>
              </div>
              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#F0FDF4] hover:bg-[#DCFCE7] text-[#16A34A] text-[11px] font-semibold transition-colors"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#16A34A]" />
                Active
              </a>
            </div>

            <dl className="mt-4 divide-y divide-[#E8EAF0]">
              {ABOUT.infoPanel.map((row) => (
                <div
                  key={row.label}
                  className="py-3.5 flex items-center justify-between gap-4"
                >
                  <dt className="font-mono text-xs uppercase tracking-wider text-[#667085]">
                    {row.label}
                  </dt>
                  <dd
                    className={`text-sm font-semibold text-right ${
                      row.isSuccess ? 'text-[#16A34A]' : 'text-[#171923]'
                    }`}
                  >
                    {row.href ? (
                      <a href={row.href} className="hover:underline">
                        {row.value}
                      </a>
                    ) : (
                      row.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>

            {/* Connected Resume Actions */}
            <div className="mt-6 pt-5 border-t border-[#E8EAF0] grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-full bg-[#F7F8FC] hover:bg-[#EEF0F7] border border-[#E8EAF0] text-xs font-semibold text-[#171923] transition-colors"
              >
                <FileText className="w-3.5 h-3.5 text-[#635BFF]" />
                <span>View Resume</span>
              </button>

              <a
                href={PROFILE.resumeUrl}
                download="Yagnik-Chaklasiya-Resume.docx"
                onClick={onDownloadResume}
                className="inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-full bg-gradient-to-r from-[#635BFF] to-[#8B5CF6] text-xs font-semibold text-white shadow-sm hover:shadow-glow transition-all"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download CV</span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
