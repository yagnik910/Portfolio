import { ArrowUp, Github, Instagram, Linkedin, Twitter } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

function FooterIcon({ name }) {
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

const FOOTER_NAV = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  return (
    <footer className="bg-[#F7F8FC] border-t border-[#E8EAF0] pt-14 pb-8">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-10 border-b border-[#E8EAF0]">
          <div className="max-w-md">
            <a
              href="#home"
              className="font-display text-lg sm:text-xl font-bold text-[#171923] inline-flex items-center gap-2"
            >
              <span className="px-2.5 py-1 rounded-xl bg-gradient-to-r from-[#635BFF] to-[#8B5CF6] text-white text-sm font-bold">
                YC
              </span>
              <span>YC — Yagnik Chaklasiya</span>
            </a>
            <p className="text-sm text-[#667085] mt-3 leading-relaxed">
              Designing and building digital experiences with creativity, curiosity, and code.
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6">
            {FOOTER_NAV.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-sm font-medium text-[#667085] hover:text-[#635BFF] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            {PROFILE.socials.map((soc) => (
              <a
                key={soc.name}
                href={soc.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={soc.name}
                className="w-9 h-9 rounded-full bg-white border border-[#E8EAF0] flex items-center justify-center text-[#667085] hover:text-[#635BFF] hover:border-[#635BFF]/50 shadow-sm transition-all"
              >
                <FooterIcon name={soc.name} />
              </a>
            ))}
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#667085]">
          <p>© 2026 Yagnik Chaklasiya. All Rights Reserved.</p>

          <a
            href="#home"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-[#E8EAF0] text-[#171923] font-medium hover:border-[#635BFF] hover:text-[#635BFF] shadow-sm transition-all"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5 text-[#635BFF]" />
          </a>
        </div>
      </div>
    </footer>
  );
}
