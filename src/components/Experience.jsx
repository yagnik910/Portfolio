import { motion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  MonitorSmartphone,
  Puzzle,
  Rocket,
  Sparkles,
} from 'lucide-react';
import { JOURNEY_TIMELINE, VALUE_PILLARS } from '../data/portfolioData';

const PILLAR_ICONS = {
  MonitorSmartphone,
  Sparkles,
  Rocket,
  Puzzle,
};

export default function Experience({ onOpenResume, onInspectLocalProject }) {
  return (
    <>
      {/* Section 7: Development Journey */}
      <section
        id="experience"
        className="py-24 bg-[#F7F8FC] border-y border-[#E8EAF0]"
      >
        <div className="max-w-5xl mx-auto px-5 sm:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-2xl mx-auto mb-16"
          >
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#635BFF]">
              Development Journey
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#171923] tracking-tight mt-2">
              My Journey So Far
            </h2>
            <p className="text-base text-[#667085] mt-2">
              From Computer Science fundamentals to shipping full-stack web experiences and API integrations.
            </p>
          </motion.div>

          {/* Modern Vertical Timeline */}
          <div className="relative pl-8 sm:pl-12 space-y-6 before:content-[''] before:absolute before:left-[15px] sm:before:left-[19px] before:top-4 before:bottom-4 before:w-[2px] before:bg-gradient-to-b before:from-[#635BFF] before:via-[#8B5CF6] before:to-[#3182F6]/30">
            {JOURNEY_TIMELINE.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="relative group"
              >
                {/* Timeline Step Node */}
                <div
                  className="absolute -left-8 sm:-left-12 top-6 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white border-2 flex items-center justify-center font-mono text-xs font-bold shadow-sm transition-transform duration-300 group-hover:scale-110"
                  style={{ borderColor: item.accent, color: item.accent }}
                >
                  {item.step}
                </div>

                <div className="bg-white rounded-3xl border border-[#E8EAF0] shadow-card hover:shadow-card-hover p-6 sm:p-7 transition-all duration-300 group-hover:translate-x-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-display text-xl font-bold text-[#171923]">
                      {item.title}
                    </h3>
                    {item.status && (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F0FDF4] text-[#16A34A] text-xs font-semibold border border-[#16A34A]/20">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Status: {item.status}</span>
                      </span>
                    )}
                  </div>

                  <p
                    className="font-mono text-xs font-medium mt-1.5"
                    style={{ color: item.accent }}
                  >
                    {item.subtitle}
                  </p>

                  <p className="text-sm sm:text-[15px] text-[#667085] mt-3 leading-relaxed">
                    {item.description}
                  </p>

                  {item.actionLabel && (
                    <div className="mt-4 pt-3 border-t border-[#E8EAF0]">
                      {item.actionType === 'resume' ? (
                        <button
                          type="button"
                          onClick={onOpenResume}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#635BFF] hover:underline"
                        >
                          <span>{item.actionLabel}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      ) : item.actionType === 'local-project' ? (
                        <button
                          type="button"
                          onClick={onInspectLocalProject}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#16A34A] hover:underline"
                        >
                          <span>{item.actionLabel}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      ) : (
                        <a
                          href={item.actionHref}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#635BFF] hover:underline"
                        >
                          <span>{item.actionLabel}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 8: What I Bring To The Table */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-2xl mx-auto mb-14"
          >
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#8B5CF6]">
              Core Strengths
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#171923] tracking-tight mt-2">
              What I Bring To The Table
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {VALUE_PILLARS.map((pillar, idx) => {
              const Icon = PILLAR_ICONS[pillar.icon] || Sparkles;
              return (
                <motion.a
                  key={pillar.title}
                  href={pillar.href}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="group bg-white rounded-3xl border border-[#E8EAF0] p-6 shadow-card hover:shadow-card-hover hover:-translate-y-1.5 transition-all duration-300 relative overflow-hidden block"
                >
                  <div
                    className="absolute top-0 inset-x-0 h-1 opacity-85"
                    style={{ backgroundColor: pillar.accent }}
                  />
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300"
                    style={{ backgroundColor: pillar.bg, color: pillar.accent }}
                  >
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#171923]">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-[#667085] mt-2 leading-relaxed">
                    {pillar.description}
                  </p>
                </motion.a>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
