import { motion } from 'framer-motion';
import { ArrowUpRight, Github, Instagram, Linkedin, Twitter } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

function PlatformIcon({ name }) {
  switch (name) {
    case 'GitHub':
      return <Github className="w-6 h-6" />;
    case 'LinkedIn':
      return <Linkedin className="w-6 h-6" />;
    case 'Instagram':
      return <Instagram className="w-6 h-6" />;
    case 'X':
      return <Twitter className="w-6 h-6" />;
    default:
      return null;
  }
}

export default function SocialPresence() {
  return (
    <section className="py-24 bg-[#F7F8FC] border-y border-[#E8EAF0]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#635BFF]">
            Social Presence
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#171923] tracking-tight mt-2">
            Let&apos;s Connect Beyond Code
          </h2>
          <p className="text-base text-[#667085] mt-2">
            Find my repositories, professional profile, and creative updates across platforms.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PROFILE.socials.map((soc, idx) => (
            <motion.a
              key={soc.name}
              href={soc.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="group bg-white rounded-3xl border border-[#E8EAF0] p-6 shadow-card hover:shadow-card-hover hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
                    style={{ backgroundColor: soc.softBg, color: soc.accent }}
                  >
                    <PlatformIcon name={soc.name} />
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-[#667085] group-hover:text-[#635BFF] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </div>

                <h3 className="font-display text-lg font-bold text-[#171923] mt-5">
                  {soc.name}
                </h3>
                <p className="font-mono text-xs text-[#635BFF] mt-0.5">
                  {soc.handle}
                </p>
                <p className="text-sm text-[#667085] mt-2.5 leading-relaxed">
                  {soc.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#E8EAF0] text-xs font-semibold text-[#171923] group-hover:text-[#635BFF] flex items-center justify-between transition-colors">
                <span>{soc.cta}</span>
                <span>→</span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
