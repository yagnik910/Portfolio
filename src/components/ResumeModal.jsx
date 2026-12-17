import { AnimatePresence, motion } from 'framer-motion';
import {
  CheckCircle2,
  Download,
  ExternalLink,
  Mail,
  Phone,
  Printer,
  X,
} from 'lucide-react';
import { JOURNEY_TIMELINE, PROFILE, SKILL_CATEGORIES } from '../data/portfolioData';

export default function ResumeModal({ open, onClose, onDownload }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-[#171923]/45 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 14 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="resume-modal-title"
            className="bg-white border border-[#E8EAF0] rounded-3xl max-w-3xl w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden"
          >
            {/* Modal Header */}
            <div className="px-6 sm:px-8 py-5 border-b border-[#E8EAF0] bg-[#F7F8FC] flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2
                  id="resume-modal-title"
                  className="font-display text-xl font-bold text-[#171923]"
                >
                  {PROFILE.name} — Curriculum Vitae
                </h2>
                <p className="text-xs font-mono text-[#635BFF] mt-0.5">
                  {PROFILE.role} · {PROFILE.education}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white border border-[#E8EAF0] text-xs font-semibold text-[#171923] hover:border-[#635BFF] hover:text-[#635BFF] transition-colors"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Print</span>
                </button>

                <a
                  href={PROFILE.resumeUrl}
                  download="Yagnik-Chaklasiya-Resume.docx"
                  onClick={onDownload}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-gradient-to-r from-[#635BFF] to-[#8B5CF6] text-xs font-semibold text-white shadow-sm hover:shadow-glow transition-all"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download .docx</span>
                </a>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume preview"
                  className="w-8 h-8 rounded-full bg-white border border-[#E8EAF0] text-[#171923] flex items-center justify-center hover:border-[#635BFF] hover:text-[#635BFF] transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
              {/* Contact Strip */}
              <div className="flex flex-wrap gap-3 text-xs text-[#667085] pb-5 border-b border-[#E8EAF0]">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#F7F8FC] border border-[#E8EAF0] hover:text-[#635BFF]"
                >
                  <Mail className="w-3.5 h-3.5 text-[#635BFF]" />
                  <span>{PROFILE.email}</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard?.writeText(PROFILE.phone);
                  }}
                  title="Copy phone number"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#F7F8FC] border border-[#E8EAF0] hover:text-[#635BFF] cursor-pointer"
                >
                  <Phone className="w-3.5 h-3.5 text-[#16A34A]" />
                  <span>{PROFILE.phone}</span>
                </button>
                <a
                  href="https://github.com/yagnik910"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#F7F8FC] border border-[#E8EAF0] hover:text-[#635BFF]"
                >
                  <span>github.com/yagnik910</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>

              {/* Summary */}
              <div>
                <h3 className="font-mono text-xs uppercase tracking-wider text-[#635BFF] font-semibold">
                  Profile Summary
                </h3>
                <p className="text-sm text-[#667085] mt-2 leading-relaxed">
                  {PROFILE.heroDescription}
                </p>
              </div>

              {/* Technical Focus */}
              <div>
                <h3 className="font-mono text-xs uppercase tracking-wider text-[#635BFF] font-semibold mb-3">
                  Core Technical Skills
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {SKILL_CATEGORIES.map((cat) => (
                    <div
                      key={cat.id}
                      className="p-4 rounded-2xl bg-[#F7F8FC] border border-[#E8EAF0]"
                    >
                      <div className="font-display text-sm font-bold text-[#171923]">
                        {cat.title}
                      </div>
                      <div className="flex flex-wrap gap-1.5 mt-2">
                        {cat.skills.map((s) => (
                          <span
                            key={s.name}
                            className="px-2 py-0.5 rounded-md bg-white border border-[#E8EAF0] font-mono text-[11px] text-[#171923]"
                          >
                            {s.name}
                            {s.score ? ` (${s.score}/5)` : ''}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Education & Milestones */}
              <div>
                <h3 className="font-mono text-xs uppercase tracking-wider text-[#635BFF] font-semibold mb-3">
                  Education &amp; Development Journey
                </h3>
                <div className="space-y-2.5">
                  {JOURNEY_TIMELINE.map((item) => (
                    <div
                      key={item.step}
                      className="flex items-start gap-3 p-3.5 rounded-2xl border border-[#E8EAF0] bg-white"
                    >
                      <CheckCircle2
                        className="w-4 h-4 shrink-0 mt-0.5"
                        style={{ color: item.accent }}
                      />
                      <div>
                        <div className="text-sm font-bold text-[#171923]">
                          {item.title}{' '}
                          <span className="font-normal text-[#667085]">
                            — {item.subtitle}
                          </span>
                        </div>
                        <p className="text-xs text-[#667085] mt-0.5">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
