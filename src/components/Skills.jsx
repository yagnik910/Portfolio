import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Code2, Cpu, Database, Wrench } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';

const CATEGORY_ICONS = {
  frontend: Code2,
  programming: Cpu,
  backend: Database,
  tools: Wrench,
};

const FILTER_TABS = ['All', 'Frontend', 'Programming', 'Backend', 'Tools'];

function ProficiencyIndicator({ score, accent }) {
  return (
    <div className="flex items-center gap-2.5 shrink-0">
      <div className="flex items-center gap-1" aria-label={`Proficiency ${score} out of 5`}>
        {[1, 2, 3, 4, 5].map((dot) => (
          <span
            key={dot}
            className="w-4 h-1.5 rounded-full transition-colors duration-300"
            style={{
              backgroundColor: dot <= score ? accent : '#E8EAF0',
            }}
          />
        ))}
      </div>
      <span className="font-mono text-xs font-semibold text-[#171923] w-7 text-right">
        {score}/5
      </span>
    </div>
  );
}

export default function Skills({ highlightedSkill, onJumpToProjects }) {
  const [activeTab, setActiveTab] = useState('All');

  const visibleCategories =
    activeTab === 'All'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((c) => c.filterLabel === activeTab);

  return (
    <section id="skills" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto mb-10"
        >
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#635BFF]">
            Technical Skills
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#171923] tracking-tight mt-2">
            My Technical Toolkit
          </h2>
          <p className="text-base sm:text-lg text-[#667085] mt-2">
            Technologies and tools I use to bring ideas to life. Click any skill to see matching projects.
          </p>
        </motion.div>

        {/* Interactive Skill Category Filter */}
        <div
          className="flex flex-wrap items-center justify-center gap-2 mb-12"
          role="tablist"
          aria-label="Filter skill categories"
        >
          {FILTER_TABS.map((tab) => {
            const active = activeTab === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab)}
                className={`relative px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors border ${
                  active
                    ? 'text-white border-transparent'
                    : 'bg-white text-[#667085] border-[#E8EAF0] hover:text-[#171923] hover:border-[#635BFF]/40'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="skill-filter-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-[#635BFF] to-[#8B5CF6] shadow-sm"
                  />
                )}
                <span className="relative z-10">{tab}</span>
              </button>
            );
          })}
        </div>

        {/* Category Cards Grid */}
        <div
          className={`grid grid-cols-1 gap-6 ${
            visibleCategories.length === 1 ? 'max-w-2xl mx-auto' : 'lg:grid-cols-2'
          }`}
        >
          {visibleCategories.map((group, idx) => {
            const Icon = CATEGORY_ICONS[group.id] || Code2;
            return (
              <motion.div
                key={group.title}
                layout
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="bg-white rounded-3xl border border-[#E8EAF0] shadow-card hover:shadow-card-hover p-6 sm:p-7 transition-all duration-300"
              >
                <div className="flex items-center gap-3.5 pb-5 border-b border-[#E8EAF0]">
                  <div
                    className="w-11 h-11 rounded-2xl flex items-center justify-center shrink-0"
                    style={{ backgroundColor: group.bg, color: group.accent }}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-[#171923]">
                      {group.title}
                    </h3>
                    <p className="text-xs text-[#667085]">{group.subtitle}</p>
                  </div>
                </div>

                <div className="mt-5 space-y-2.5">
                  {group.skills.map((skill) => {
                    const isHighlighted = highlightedSkill === skill.name;
                    return (
                      <button
                        key={skill.name}
                        type="button"
                        onClick={() => onJumpToProjects?.(skill.relatedFilter || 'All')}
                        className={`w-full text-left group flex items-center justify-between gap-4 p-3 rounded-2xl border transition-all duration-200 cursor-pointer ${
                          isHighlighted
                            ? 'bg-[#EEF2FF] border-[#635BFF]/45 ring-2 ring-[#635BFF]/20'
                            : 'bg-[#F7F8FC]/70 hover:bg-[#F7F8FC] border-transparent hover:border-[#E8EAF0]'
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="text-sm font-semibold text-[#171923] flex items-center gap-1.5">
                            <span>{skill.name}</span>
                            <ArrowRight className="w-3.5 h-3.5 text-[#635BFF] opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                          </div>
                          <div className="text-xs text-[#667085] truncate mt-0.5">
                            {skill.note}
                          </div>
                        </div>

                        {skill.score ? (
                          <ProficiencyIndicator score={skill.score} accent={group.accent} />
                        ) : (
                          <span
                            className="font-mono text-[11px] font-semibold px-2.5 py-1 rounded-full shrink-0"
                            style={{ backgroundColor: group.bg, color: group.accent }}
                          >
                            {skill.tag}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
