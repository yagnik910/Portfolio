import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Linkedin,
  Loader2,
  Mail,
  Phone,
  Send,
  User,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Contact({ nameInputRef, onNotify }) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // 'idle' | 'submitting' | 'ready' | 'error'
  const [copiedEmail, setCopiedEmail] = useState(false);

  const validate = () => {
    const next = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = 'Please enter your full name (at least 2 characters).';
    }
    if (!form.email.trim() || !EMAIL_REGEX.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim() || form.subject.trim().length < 3) {
      next.subject = 'Please add a short subject.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = 'Please enter a message (at least 10 characters).';
    }
    return next;
  };

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(PROFILE.email);
    setCopiedEmail(true);
    onNotify?.('Email address copied to clipboard!');
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const formattedBody = () =>
    `Hi Yagnik,\n\nName: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`;

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(form.subject.trim());
    const body = encodeURIComponent(formattedBody());
    return `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  const buildGmailHref = () => {
    const su = encodeURIComponent(form.subject.trim());
    const body = encodeURIComponent(formattedBody());
    return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(PROFILE.email)}&su=${su}&body=${body}`;
  };

  const handleCopyMessage = () => {
    const text = `To: ${PROFILE.email}\nSubject: ${form.subject.trim()}\n\n${formattedBody()}`;
    navigator.clipboard?.writeText(text);
    onNotify?.('Formatted message copied to clipboard!');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      setStatus('error');
      return;
    }

    setStatus('submitting');
    setTimeout(() => {
      setStatus('ready');
      onNotify?.('Message formatted! Choose Gmail, Mail App, or Copy below.');
    }, 250);
  };

  const linkedinUrl = PROFILE.socials.find((s) => s.name === 'LinkedIn')?.href;

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#635BFF]">
            Get In Touch
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#171923] tracking-tight mt-2">
            Have a Project in Mind?
          </h2>
          <p className="text-base text-[#667085] mt-3 leading-relaxed">
            I&apos;m always interested in connecting with people, exploring opportunities, and building meaningful digital experiences. Let&apos;s discuss what we can create together.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Contact Details & Direct Actions */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 space-y-5"
          >
            <div className="bg-[#F7F8FC] rounded-3xl border border-[#E8EAF0] p-6 sm:p-7 space-y-5">
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-2xl bg-white border border-[#E8EAF0] text-[#635BFF] flex items-center justify-center shadow-sm">
                  <User className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-wider text-[#667085]">
                    Name
                  </div>
                  <div className="font-display text-base font-bold text-[#171923]">
                    {PROFILE.name}
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-11 h-11 rounded-2xl bg-white border border-[#E8EAF0] text-[#3182F6] flex items-center justify-center shadow-sm shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-mono text-[11px] uppercase tracking-wider text-[#667085]">
                      Email
                    </div>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="text-sm sm:text-base font-semibold text-[#171923] hover:text-[#635BFF] truncate block transition-colors"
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
                  className="p-2.5 rounded-xl bg-white border border-[#E8EAF0] text-[#667085] hover:text-[#635BFF] hover:border-[#635BFF]/40 transition-colors shrink-0"
                >
                  {copiedEmail ? (
                    <Check className="w-4 h-4 text-[#16A34A]" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>

              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-2xl bg-white border border-[#E8EAF0] text-[#16A34A] flex items-center justify-center shadow-sm shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-mono text-[11px] uppercase tracking-wider text-[#667085]">
                      Phone
                    </div>
                    <a
                      href={PROFILE.phoneHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm sm:text-base font-semibold text-[#171923] hover:text-[#635BFF] transition-colors"
                    >
                      {PROFILE.phone}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard?.writeText(PROFILE.phone);
                    onNotify?.(`Phone number ${PROFILE.phone} copied to clipboard!`);
                  }}
                  aria-label="Copy phone number"
                  title="Copy phone"
                  className="p-2.5 rounded-xl bg-white border border-[#E8EAF0] text-[#667085] hover:text-[#635BFF] hover:border-[#635BFF]/40 transition-colors shrink-0"
                >
                  <Copy className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Direct Contact Action Buttons */}
            <div className="grid grid-cols-3 gap-3">
              <a
                href={`mailto:${PROFILE.email}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  navigator.clipboard?.writeText(PROFILE.email);
                  onNotify?.(`Email copied (${PROFILE.email})`);
                }}
                className="inline-flex items-center justify-center gap-1.5 py-3 px-3 rounded-2xl bg-[#EEF2FF] text-[#635BFF] border border-[#635BFF]/20 text-xs sm:text-sm font-semibold hover:bg-[#635BFF] hover:text-white transition-all cursor-pointer"
              >
                <Mail className="w-4 h-4 shrink-0" />
                <span>Email Me</span>
              </a>
              <button
                type="button"
                onClick={() => {
                  navigator.clipboard?.writeText(PROFILE.phone);
                  onNotify?.(`Phone number ${PROFILE.phone} copied to clipboard!`);
                }}
                className="inline-flex items-center justify-center gap-1.5 py-3 px-3 rounded-2xl bg-[#F0FDF4] text-[#16A34A] border border-[#16A34A]/20 text-xs sm:text-sm font-semibold hover:bg-[#16A34A] hover:text-white transition-all cursor-pointer"
              >
                <Phone className="w-4 h-4 shrink-0" />
                <span>Call Me</span>
              </button>
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 py-3 px-3 rounded-2xl bg-[#EFF6FF] text-[#3182F6] border border-[#3182F6]/20 text-xs sm:text-sm font-semibold hover:bg-[#3182F6] hover:text-white transition-all"
              >
                <Linkedin className="w-4 h-4 shrink-0" />
                <span>LinkedIn</span>
              </a>
            </div>
          </motion.div>

          {/* Right Contact Form */}
          <motion.form
            onSubmit={handleSubmit}
            noValidate
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="lg:col-span-7 bg-white rounded-3xl border border-[#E8EAF0] shadow-card p-6 sm:p-8 space-y-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-semibold text-[#171923] mb-1.5"
                >
                  Full Name
                </label>
                <input
                  ref={nameInputRef}
                  id="contact-name"
                  name="name"
                  type="text"
                  value={form.name}
                  onChange={(e) => {
                    setForm({ ...form, name: e.target.value });
                    if (errors.name) setErrors({ ...errors, name: '' });
                  }}
                  placeholder="Your full name"
                  aria-invalid={Boolean(errors.name)}
                  className={`w-full rounded-2xl bg-[#F7F8FC] border px-4 py-3 text-sm text-[#171923] placeholder:text-[#667085]/70 focus:outline-none focus:bg-white transition-colors ${
                    errors.name
                      ? 'border-rose-500 focus:border-rose-500'
                      : 'border-[#E8EAF0] focus:border-[#635BFF]'
                  }`}
                />
                {errors.name && (
                  <p className="text-xs text-rose-600 mt-1 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{errors.name}</span>
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-semibold text-[#171923] mb-1.5"
                >
                  Email Address
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={(e) => {
                    setForm({ ...form, email: e.target.value });
                    if (errors.email) setErrors({ ...errors, email: '' });
                  }}
                  placeholder="you@example.com"
                  aria-invalid={Boolean(errors.email)}
                  className={`w-full rounded-2xl bg-[#F7F8FC] border px-4 py-3 text-sm text-[#171923] placeholder:text-[#667085]/70 focus:outline-none focus:bg-white transition-colors ${
                    errors.email
                      ? 'border-rose-500 focus:border-rose-500'
                      : 'border-[#E8EAF0] focus:border-[#635BFF]'
                  }`}
                />
                {errors.email && (
                  <p className="text-xs text-rose-600 mt-1 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{errors.email}</span>
                  </p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="block text-xs font-semibold text-[#171923] mb-1.5"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                value={form.subject}
                onChange={(e) => {
                  setForm({ ...form, subject: e.target.value });
                  if (errors.subject) setErrors({ ...errors, subject: '' });
                }}
                placeholder="Full-Stack Role / Project Collaboration"
                aria-invalid={Boolean(errors.subject)}
                className={`w-full rounded-2xl bg-[#F7F8FC] border px-4 py-3 text-sm text-[#171923] placeholder:text-[#667085]/70 focus:outline-none focus:bg-white transition-colors ${
                  errors.subject
                    ? 'border-rose-500 focus:border-rose-500'
                    : 'border-[#E8EAF0] focus:border-[#635BFF]'
                }`}
              />
              {errors.subject && (
                <p className="text-xs text-rose-600 mt-1 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>{errors.subject}</span>
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-xs font-semibold text-[#171923] mb-1.5"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                value={form.message}
                onChange={(e) => {
                  setForm({ ...form, message: e.target.value });
                  if (errors.message) setErrors({ ...errors, message: '' });
                }}
                placeholder="Tell me about your role, project, or idea..."
                aria-invalid={Boolean(errors.message)}
                className={`w-full rounded-2xl bg-[#F7F8FC] border px-4 py-3 text-sm text-[#171923] placeholder:text-[#667085]/70 focus:outline-none focus:bg-white transition-colors resize-none ${
                  errors.message
                    ? 'border-rose-500 focus:border-rose-500'
                    : 'border-[#E8EAF0] focus:border-[#635BFF]'
                }`}
              />
              {errors.message && (
                <p className="text-xs text-rose-600 mt-1 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>{errors.message}</span>
                </p>
              )}
            </div>

            <div className="pt-1 space-y-3">
              <button
                type="submit"
                disabled={status === 'submitting'}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-[#635BFF] to-[#8B5CF6] hover:shadow-glow hover:-translate-y-0.5 disabled:opacity-70 transition-all duration-200"
              >
                {status === 'submitting' ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Preparing Email...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Send Message</span>
                  </>
                )}
              </button>

              {status === 'error' && (
                <div
                  role="alert"
                  className="p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-xs text-rose-700 flex items-center gap-2"
                >
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>Please fix the highlighted fields above before sending.</span>
                </div>
              )}

              {status === 'ready' && (
                <div
                  role="status"
                  className="p-4 rounded-2xl bg-[#F0FDF4] border border-[#16A34A]/25 text-xs text-[#15803D] space-y-3"
                >
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 shrink-0 text-[#16A34A] mt-0.5" />
                    <span>
                      Your message is formatted and handed off to your email client (this static site does not store or transmit messages on a backend server). Choose an option below:
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <a
                      href={buildGmailHref()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white border border-[#16A34A]/30 text-[#15803D] font-semibold hover:bg-[#16A34A] hover:text-white transition-colors"
                    >
                      <span>Open in Gmail</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                    <a
                      href={buildMailtoHref()}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white border border-[#16A34A]/30 text-[#15803D] font-semibold hover:bg-[#16A34A] hover:text-white transition-colors"
                    >
                      <Mail className="w-3 h-3" />
                      <span>Open Default Mail App</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyMessage}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white border border-[#16A34A]/30 text-[#15803D] font-semibold hover:bg-[#16A34A] hover:text-white transition-colors"
                    >
                      <Copy className="w-3 h-3" />
                      <span>Copy Formatted Message</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
