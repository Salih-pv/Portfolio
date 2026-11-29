import React, { useState, useCallback } from 'react';
import Navbar from './components/Navbar';
import BentoGrid from './components/BentoGrid';
import ProjectsSection from './components/ProjectsSection';
import StatsBar from './components/StatsBar';
import ContactFooter from './components/ContactFooter';
import { AchievementsModal, ProjectModal, ResumeModal } from './components/Modals';
import Toast from './components/Toast';
import { PROFILE } from './data/portfolio';

export default function App() {
  const [achievementsOpen, setAchievementsOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [activeProject, setActiveProject] = useState(null);
  const [copied, setCopied] = useState(false);
  const [toastMsg, setToastMsg] = useState('');

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setToastMsg('Email copied to clipboard');
      setTimeout(() => {
        setCopied(false);
        setToastMsg('');
      }, 2400);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#F4F4F2] text-[#141414]">
      <Navbar />

      <main className="mx-auto max-w-[1160px] px-4 pb-10 pt-2 sm:px-6">
        <BentoGrid
          onOpenAchievements={() => setAchievementsOpen(true)}
          onOpenResume={() => setResumeOpen(true)}
          onSelectProject={(project) => setActiveProject(project)}
        />

        <ProjectsSection onSelectProject={(project) => setActiveProject(project)} />

        <StatsBar />

        <ContactFooter onCopyEmail={handleCopyEmail} copied={copied} />
      </main>

      <AchievementsModal
        isOpen={achievementsOpen}
        onClose={() => setAchievementsOpen(false)}
      />

      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />

      <ResumeModal
        isOpen={resumeOpen}
        onClose={() => setResumeOpen(false)}
      />

      <Toast message={toastMsg} />
    </div>
  );
}
