import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Eye,
  FolderGit2,
  Github,
  Laptop,
  MailCheck,
  Search,
  Server,
  X,
  Zap,
} from 'lucide-react';
import { PROJECT_FILTERS, PROJECTS } from '../data/portfolioData';

function LocalBackendMockup() {
  return (
    <div className="w-full h-full bg-gradient-to-br from-[#F7F8FC] via-[#EEF2FF] to-[#F5F3FF] p-5 pt-12 flex flex-col justify-between select-none relative overflow-hidden">
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white border border-[#E8EAF0] font-mono text-[10px] font-semibold text-[#635BFF] shadow-sm">
          <Laptop className="w-3 h-3" />
          <span>Visual Architecture Mockup</span>
        </span>
        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#F0FDF4] border border-[#16A34A]/20 font-mono text-[10px] font-semibold text-[#16A34A]">
          <Zap className="w-3 h-3" />
          <span>202 Accepted · &lt;10ms</span>
        </span>
      </div>

      <div className="my-auto pt-3 space-y-2.5">
        <div className="bg-white rounded-xl border border-[#E8EAF0] p-3 shadow-sm flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <span className="px-2 py-0.5 rounded bg-[#635BFF]/10 text-[#635BFF] font-mono text-[10px] font-bold">
              POST
            </span>
            <span className="font-mono text-xs text-[#171923] truncate">
              /api/service-request
            </span>
          </div>
          <span className="font-mono text-[10px] text-[#667085] shrink-0">
            async
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div className="bg-white/90 rounded-xl border border-[#E8EAF0] p-2.5 flex items-center gap-2">
            <Server className="w-4 h-4 text-[#8B5CF6] shrink-0" />
            <span className="text-[11px] font-medium text-[#171923] truncate">
              Express Event Loop
            </span>
          </div>
          <div className="bg-white/90 rounded-xl border border-[#E8EAF0] p-2.5 flex items-center gap-2">
            <MailCheck className="w-4 h-4 text-[#16A34A] shrink-0" />
            <span className="text-[11px] font-medium text-[#171923] truncate">
              SMTP Pooling
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Projects({
  activeFilter,
  setActiveFilter,
  previewProject,
  setPreviewProject,
}) {
  const [searchQuery, setSearchQuery] = useState('');

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredProjects = PROJECTS.filter((project) => {
    const matchesCategory =
      activeFilter === 'All' || project.filterCategory === activeFilter;
    if (!matchesCategory) return false;
    if (!normalizedQuery) return true;
    return (
      project.title.toLowerCase().includes(normalizedQuery) ||
      project.categoryLabel.toLowerCase().includes(normalizedQuery) ||
      project.description.toLowerCase().includes(normalizedQuery) ||
      project.tags.some((t) => t.toLowerCase().includes(normalizedQuery))
    );
  });

  const countFor = (filter) =>
    filter === 'All'
      ? PROJECTS.length
      : PROJECTS.filter((p) => p.filterCategory === filter).length;

  const currentModalIndex = previewProject
    ? PROJECTS.findIndex((p) => p.id === previewProject.id)
    : -1;

  const goModalSibling = (delta) => {
    if (currentModalIndex === -1) return;
    const nextIdx = (currentModalIndex + delta + PROJECTS.length) % PROJECTS.length;
    setPreviewProject(PROJECTS[nextIdx]);
  };

  return (
    <section id="projects" className="py-24 bg-[#F7F8FC] border-t border-[#E8EAF0]">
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
            Featured Projects
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#171923] tracking-tight mt-2">
            Things I&apos;ve Built
          </h2>
          <p className="text-base sm:text-lg text-[#667085] mt-2">
            A collection of digital experiences, experiments, and practical full-stack applications.
          </p>
        </motion.div>

        {/* Search + Category Filter Controls */}
        <div className="space-y-5 mb-12">
          <div className="max-w-md mx-auto relative">
            <Search className="w-4 h-4 text-[#667085] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search projects by name, tech, or category..."
              aria-label="Search projects"
              className="w-full pl-11 pr-10 py-2.5 rounded-full bg-white border border-[#E8EAF0] text-sm text-[#171923] placeholder:text-[#667085]/75 focus:outline-none focus:border-[#635BFF] shadow-sm transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full text-[#667085] hover:text-[#171923]"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <div
            className="flex flex-wrap items-center justify-center gap-2"
            role="tablist"
            aria-label="Filter projects by category"
          >
            {PROJECT_FILTERS.map((filter) => {
              const isActive = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(filter)}
                  className={`relative px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors border ${
                    isActive
                      ? 'text-white border-transparent'
                      : 'bg-white text-[#667085] border-[#E8EAF0] hover:text-[#171923] hover:border-[#635BFF]/40'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="project-filter-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-[#635BFF] to-[#8B5CF6] shadow-sm"
                    />
                  )}
                  <span className="relative z-10">
                    {filter}{' '}
                    <span className={isActive ? 'text-white/85' : 'text-[#667085]/70'}>
                      ({countFor(filter)})
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Grid */}
        {filteredProjects.length > 0 ? (
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: 12 }}
                  transition={{ duration: 0.28 }}
                  className="group bg-white rounded-3xl border border-[#E8EAF0] shadow-card hover:shadow-card-hover overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1.5"
                >
                  {/* Visual Preview / Actual Website Screenshot */}
                  <div className="relative aspect-[16/10] bg-[#F7F8FC] overflow-hidden border-b border-[#E8EAF0]">
                    {project.image ? (
                      <img
                        src={project.image}
                        alt={`${project.title} live website screenshot`}
                        loading="lazy"
                        className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <LocalBackendMockup />
                    )}

                    {/* Project Number Pill */}
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/95 backdrop-blur-sm border border-[#E8EAF0] font-mono text-[11px] font-bold text-[#171923] shadow-sm">
                      #{project.number}
                    </span>

                    {/* Local Development Project Label */}
                    {project.isLocalProject && (
                      <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-[#EEF2FF] border border-[#635BFF]/25 font-mono text-[10px] font-semibold text-[#635BFF] shadow-sm">
                        {project.localBadge}
                      </span>
                    )}

                    {/* Hover Preview Overlay */}
                    <div className="absolute inset-0 bg-white/80 backdrop-blur-[3px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3 p-4">
                      <button
                        type="button"
                        onClick={() => setPreviewProject(project)}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-[#171923] border border-[#E8EAF0] shadow-card text-xs font-semibold hover:border-[#635BFF] hover:text-[#635BFF] transition-colors"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>Quick Preview</span>
                      </button>

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-gradient-to-r from-[#635BFF] to-[#8B5CF6] text-white shadow-glow text-xs font-semibold hover:opacity-95 transition-opacity"
                        >
                          <span>Visit Live</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className="font-mono text-[11px] font-semibold uppercase tracking-wider"
                          style={{ color: project.accent }}
                        >
                          {project.categoryLabel}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => setPreviewProject(project)}
                        className="text-left block w-full"
                      >
                        <h3 className="font-display text-xl font-bold text-[#171923] mt-1.5 group-hover:text-[#635BFF] transition-colors">
                          {project.title}
                        </h3>
                      </button>

                      <p className="text-sm text-[#667085] mt-2 leading-relaxed">
                        {project.description}
                      </p>

                      {/* Technology Tags */}
                      <div className="flex flex-wrap gap-1.5 mt-4">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2.5 py-1 rounded-full bg-[#F7F8FC] border border-[#E8EAF0] font-mono text-[11px] font-medium text-[#667085]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Card Action Buttons */}
                    <div className="mt-6 pt-4 border-t border-[#E8EAF0] flex flex-wrap items-center justify-between gap-2.5">
                      {project.liveUrl ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold text-white bg-gradient-to-r from-[#635BFF] to-[#3182F6] hover:shadow-glow transition-all"
                        >
                          <span>Live Preview</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setPreviewProject(project)}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold bg-[#EEF2FF] text-[#635BFF] border border-[#635BFF]/20 hover:bg-[#635BFF] hover:text-white transition-colors"
                        >
                          <FolderGit2 className="w-3.5 h-3.5" />
                          <span>Inspect Architecture</span>
                        </button>
                      )}

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setPreviewProject(project)}
                          className="px-3 py-2 rounded-full text-xs font-semibold text-[#667085] hover:text-[#635BFF] bg-[#F7F8FC] hover:bg-[#EEF2FF] border border-[#E8EAF0] transition-colors"
                        >
                          Details
                        </button>

                        {project.repoUrl && (
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold text-[#171923] bg-[#F7F8FC] hover:bg-[#EEF0F7] border border-[#E8EAF0] transition-colors"
                          >
                            <Github className="w-3.5 h-3.5" />
                            <span>GitHub</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <div className="bg-white rounded-3xl border border-[#E8EAF0] p-10 text-center max-w-lg mx-auto">
            <p className="font-display text-lg font-bold text-[#171923]">
              No projects match &ldquo;{searchQuery}&rdquo;
            </p>
            <p className="text-sm text-[#667085] mt-1">
              Try clearing your search or switching back to all projects.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setActiveFilter('All');
              }}
              className="mt-4 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#635BFF] to-[#8B5CF6] text-xs font-semibold text-white shadow-sm"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* View All Projects Button when Filtered */}
        {(activeFilter !== 'All' || searchQuery) && filteredProjects.length > 0 && (
          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={() => {
                setActiveFilter('All');
                setSearchQuery('');
              }}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white border border-[#E8EAF0] text-sm font-semibold text-[#171923] hover:border-[#635BFF] hover:text-[#635BFF] shadow-sm transition-all"
            >
              <span>View All Projects ({PROJECTS.length})</span>
            </button>
          </div>
        )}
      </div>

      {/* Light Project Preview Modal with Next/Prev Navigation */}
      <AnimatePresence>
        {previewProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#171923]/40 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setPreviewProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.2 }}
              className="bg-white border border-[#E8EAF0] rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="modal-project-title"
            >
              <div className="relative aspect-[16/9] bg-[#F7F8FC] border-b border-[#E8EAF0] overflow-hidden">
                {previewProject.image ? (
                  <img
                    src={previewProject.image}
                    alt={`${previewProject.title} preview`}
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <LocalBackendMockup />
                )}

                <button
                  type="button"
                  onClick={() => setPreviewProject(null)}
                  aria-label="Close project preview"
                  className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-white/95 border border-[#E8EAF0] text-[#171923] flex items-center justify-center hover:border-[#635BFF] hover:text-[#635BFF] shadow-sm transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-6 sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className="font-mono text-xs font-semibold uppercase tracking-wider"
                    style={{ color: previewProject.accent }}
                  >
                    Project {previewProject.number} · {previewProject.categoryLabel}
                  </span>
                  {previewProject.isLocalProject && (
                    <span className="px-3 py-1 rounded-full bg-[#EEF2FF] text-[#635BFF] font-mono text-[11px] font-semibold">
                      {previewProject.localBadge}
                    </span>
                  )}
                </div>

                <h3
                  id="modal-project-title"
                  className="font-display text-2xl font-bold text-[#171923] mt-2"
                >
                  {previewProject.title}
                </h3>

                <p className="text-sm sm:text-base text-[#667085] mt-3 leading-relaxed">
                  {previewProject.description}
                </p>

                {previewProject.architectureNotes && (
                  <div className="mt-4 p-4 rounded-2xl bg-[#F7F8FC] border border-[#E8EAF0] space-y-2">
                    <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#635BFF]">
                      Local Architecture Highlights
                    </div>
                    {previewProject.architectureNotes.map((note) => (
                      <div key={note} className="flex items-start gap-2 text-xs text-[#171923]">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#16A34A] shrink-0 mt-0.5" />
                        <span>{note}</span>
                      </div>
                    ))}
                  </div>
                )}

                <div className="flex flex-wrap gap-2 mt-5">
                  {previewProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full bg-[#F7F8FC] border border-[#E8EAF0] font-mono text-xs font-medium text-[#667085]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-7 pt-5 border-t border-[#E8EAF0] flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-2.5">
                    {previewProject.liveUrl && (
                      <a
                        href={previewProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-[#635BFF] to-[#3182F6] hover:shadow-glow transition-all"
                      >
                        <span>Live Preview</span>
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                    {previewProject.repoUrl && (
                      <a
                        href={previewProject.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-[#171923] bg-[#F7F8FC] border border-[#E8EAF0] hover:bg-[#EEF0F7] transition-colors"
                      >
                        <Github className="w-4 h-4" />
                        <span>View GitHub</span>
                      </a>
                    )}
                  </div>

                  {/* Prev / Next Project Switcher */}
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => goModalSibling(-1)}
                      aria-label="Previous project"
                      className="p-2 rounded-full bg-[#F7F8FC] border border-[#E8EAF0] text-[#171923] hover:border-[#635BFF] hover:text-[#635BFF] transition-colors"
                    >
                      <ArrowLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => goModalSibling(1)}
                      aria-label="Next project"
                      className="p-2 rounded-full bg-[#F7F8FC] border border-[#E8EAF0] text-[#171923] hover:border-[#635BFF] hover:text-[#635BFF] transition-colors"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
