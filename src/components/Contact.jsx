import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, ExternalLink, Linkedin, Mail, Phone, User } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function Contact({ onNotify }) {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(PROFILE.email);
    setCopiedEmail(true);
    onNotify?.('Email address copied to clipboard!');
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleCopyPhone = () => {
    navigator.clipboard?.writeText(PROFILE.phone);
    setCopiedPhone(true);
    onNotify?.(`Phone number ${PROFILE.phone} copied to clipboard!`);
    setTimeout(() => setCopiedPhone(false), 2000);
  };

  const linkedinUrl = PROFILE.socials.find((s) => s.name === 'LinkedIn')?.href;
  const gmailHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(PROFILE.email)}`;

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#635BFF]">
            Get In Touch
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#171923] tracking-tight mt-2">
            Have a Project in Mind?
          </h2>
          <p className="text-base text-[#667085] mt-3 leading-relaxed">
            I&apos;m always interested in connecting with people, exploring opportunities, and building meaningful digital experiences. Reach out directly below!
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="space-y-6"
        >
          <div className="bg-[#F7F8FC] rounded-3xl border border-[#E8EAF0] p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-[1fr_1.55fr_1.1fr] gap-5">
            {/* Name */}
            <div className="bg-white rounded-2xl border border-[#E8EAF0] p-5 flex items-center gap-3.5 shadow-card">
              <div className="w-11 h-11 rounded-2xl bg-[#EEF2FF] text-[#635BFF] flex items-center justify-center shrink-0">
                <User className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <div className="font-mono text-[11px] uppercase tracking-wider text-[#667085]">
                  Name
                </div>
                <div className="font-display text-base font-bold text-[#171923] truncate">
                  {PROFILE.name}
                </div>
              </div>
            </div>

            {/* Email */}
            <div className="bg-white rounded-2xl border border-[#E8EAF0] p-5 flex items-center justify-between gap-2 shadow-card">
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-11 h-11 rounded-2xl bg-[#EFF6FF] text-[#3182F6] flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <div className="font-mono text-[11px] uppercase tracking-wider text-[#667085]">
                    Email
                  </div>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-semibold text-[#171923] hover:text-[#635BFF] truncate block transition-colors"
                  >
                    {PROFILE.email}
                  </a>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                title="Copy email"
                className="p-2 rounded-xl bg-[#F7F8FC] border border-[#E8EAF0] text-[#667085] hover:text-[#635BFF] hover:border-[#635BFF]/40 transition-colors shrink-0"
              >
                {copiedEmail ? (
                  <Check className="w-4 h-4 text-[#16A34A]" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </button>
            </div>

            {/* Phone */}
            <div className="bg-white rounded-2xl border border-[#E8EAF0] p-5 flex items-center justify-between gap-2 shadow-card">
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-11 h-11 rounded-2xl bg-[#F0FDF4] text-[#16A34A] flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <div className="font-mono text-[11px] uppercase tracking-wider text-[#667085]">
                    Phone
                  </div>
                  <span className="text-sm font-semibold text-[#171923] block truncate">
                    {PROFILE.phone}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCopyPhone}
                aria-label="Copy phone number"
                title="Copy phone"
                className="p-2 rounded-xl bg-[#F7F8FC] border border-[#E8EAF0] text-[#667085] hover:text-[#635BFF] hover:border-[#635BFF]/40 transition-colors shrink-0"
              >
                {copiedPhone ? (
                  <Check className="w-4 h-4 text-[#16A34A]" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          {/* Direct Contact Action Buttons */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
            <a
              href={gmailHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 py-3.5 px-4 rounded-2xl bg-gradient-to-r from-[#635BFF] to-[#8B5CF6] text-white text-sm font-semibold shadow-sm hover:shadow-glow hover:-translate-y-0.5 transition-all"
            >
              <Mail className="w-4 h-4 shrink-0" />
              <span>Open Gmail</span>
              <ExternalLink className="w-3.5 h-3.5 shrink-0" />
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center justify-center gap-2 py-3.5 px-4 rounded-2xl bg-[#EEF2FF] text-[#635BFF] border border-[#635BFF]/20 text-sm font-semibold hover:bg-[#635BFF] hover:text-white transition-all cursor-pointer"
            >
              <Copy className="w-4 h-4 shrink-0" />
              <span>Copy Email</span>
            </button>

            <button
              type="button"
              onClick={handleCopyPhone}
              className="inline-flex items-center justify-center gap-2 py-3.5 px-4 rounded-2xl bg-[#F0FDF4] text-[#16A34A] border border-[#16A34A]/20 text-sm font-semibold hover:bg-[#16A34A] hover:text-white transition-all cursor-pointer"
            >
              <Phone className="w-4 h-4 shrink-0" />
              <span>Call / Copy</span>
            </button>

            <a
              href={linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 py-3.5 px-4 rounded-2xl bg-[#EFF6FF] text-[#3182F6] border border-[#3182F6]/20 text-sm font-semibold hover:bg-[#3182F6] hover:text-white transition-all"
            >
              <Linkedin className="w-4 h-4 shrink-0" />
              <span>LinkedIn</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
