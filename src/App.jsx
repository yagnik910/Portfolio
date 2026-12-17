import { useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import SocialPresence from './components/SocialPresence';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ResumeModal from './components/ResumeModal';
import { PROJECTS } from './data/portfolioData';

export default function App() {
  const [resumeOpen, setResumeOpen] = useState(false);
  const [activeProjectFilter, setActiveProjectFilter] = useState('All');
  const [previewProject, setPreviewProject] = useState(null);
  const [highlightedSkill, setHighlightedSkill] = useState(null);
  const [toastMessage, setToastMessage] = useState(null);

  const contactNameRef = useRef(null);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 2800);
  };

  const handleJumpToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => {
      contactNameRef.current?.focus();
    }, 450);
  };

  const handleJumpToProjects = (filter = 'All') => {
    setActiveProjectFilter(filter);
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSelectSkill = (skillName) => {
    setHighlightedSkill(skillName);
    document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' });
    showToast(`Highlighted skill: ${skillName}`);
    setTimeout(() => {
      setHighlightedSkill((prev) => (prev === skillName ? null : prev));
    }, 3500);
  };

  const handleInspectLocalProject = () => {
    const localProj = PROJECTS.find((p) => p.isLocalProject);
    if (localProj) {
      setPreviewProject(localProj);
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white text-[#171923]">
        <Navbar
          onOpenResume={() => setResumeOpen(true)}
          onDownloadResume={() => showToast('Downloading Yagnik-Chaklasiya-Resume.docx')}
          onJumpToContact={handleJumpToContact}
        />

        <main>
          <Hero
            onJumpToContact={handleJumpToContact}
            onJumpToProjects={handleJumpToProjects}
            onSelectSkill={handleSelectSkill}
          />
          <About
            onOpenResume={() => setResumeOpen(true)}
            onDownloadResume={() => showToast('Downloading Yagnik-Chaklasiya-Resume.docx')}
          />
          <Skills
            highlightedSkill={highlightedSkill}
            onJumpToProjects={handleJumpToProjects}
          />
          <Projects
            activeFilter={activeProjectFilter}
            setActiveFilter={setActiveProjectFilter}
            previewProject={previewProject}
            setPreviewProject={setPreviewProject}
          />
          <Experience
            onOpenResume={() => setResumeOpen(true)}
            onInspectLocalProject={handleInspectLocalProject}
          />
          <SocialPresence />
          <Contact nameInputRef={contactNameRef} onNotify={showToast} />
        </main>

        <Footer />

        <ResumeModal
          open={resumeOpen}
          onClose={() => setResumeOpen(false)}
          onDownload={() => showToast('Downloading Yagnik-Chaklasiya-Resume.docx')}
        />

        {/* Global Toast Feedback */}
        <AnimatePresence>
          {toastMessage && (
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 18 }}
              role="status"
              aria-live="polite"
              className="fixed bottom-5 right-5 z-50 flex items-center gap-2 px-4 py-3 rounded-2xl bg-white border border-[#E8EAF0] shadow-card-hover text-xs font-semibold text-[#171923]"
            >
              <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0" />
              <span>{toastMessage}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
