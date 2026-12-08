import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import type { Language, ProjectItem } from '../types/portfolio';
import { UI_COPY } from '../data/portfolioData';
import { ArtworkCanvas } from './ArtworkCanvas';
import { GithubIcon } from './Icons';

interface ProjectModalProps {
  project: ProjectItem | null;
  lang: Language;
  onClose: () => void;
}

export const ProjectModal = ({ project, lang, onClose }: ProjectModalProps) => {
  const copy = UI_COPY[lang].modal;

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-[#0D0D0D]/80 backdrop-blur-sm flex items-center justify-center p-4 md:p-8 overflow-y-auto"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl bg-[#F2F2F0] text-[#0D0D0D] border-2 border-[#0D0D0D] shadow-2xl overflow-hidden my-auto"
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#0D0D0D] bg-[#EAEAE6]">
              <div className="font-mono-tech text-xs tracking-wider uppercase">
                ARCHIVE // {project.index} — {project.year}
              </div>
              <button
                onClick={onClose}
                className="inline-flex items-center gap-1.5 font-mono-tech text-xs px-2.5 py-1 border border-[#0D0D0D] hover:bg-[#0D0D0D] hover:text-[#F2F2F0] transition-colors cursor-pointer"
              >
                <span>ESC</span>
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12">
              {/* Left Visual & Meta */}
              <div className="md:col-span-5 border-b md:border-b-0 md:border-r border-[#0D0D0D] p-5 flex flex-col justify-between bg-[#EAEAE6]/50">
                <div>
                  <div className="w-full aspect-[4/3] border border-[#0D0D0D] overflow-hidden mb-5 bg-[#0D0D0D]">
                    <ArtworkCanvas artKey={project.artKey} width={640} height={480} />
                  </div>

                  <div className="mb-4">
                    <div className="font-mono-tech text-[10px] tracking-widest text-[#0D0D0D]/60 mb-1">
                      {copy.role}
                    </div>
                    <div className="text-sm font-semibold">{project.role[lang]}</div>
                  </div>

                  <div>
                    <div className="font-mono-tech text-[10px] tracking-widest text-[#0D0D0D]/60 mb-2">
                      {copy.stack}
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="font-mono-tech text-[11px] px-2 py-0.5 border border-[#0D0D0D] bg-[#F2F2F0]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <a
                  href={project.repo}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 w-full inline-flex items-center justify-between px-4 py-3 bg-[#0D0D0D] text-[#F2F2F0] font-mono-tech text-xs tracking-wider hover:bg-[#0D0D0D]/85 transition-colors"
                >
                  <span className="inline-flex items-center gap-2">
                    <GithubIcon className="w-4 h-4" />
                    {copy.repoBtn}
                  </span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>

              {/* Right Case Study Details */}
              <div className="md:col-span-7 p-6 md:p-8 flex flex-col justify-between">
                <div>
                  <div className="font-mono-tech text-xs text-[#0D0D0D]/65 mb-2">
                    {project.category[lang]}
                  </div>
                  <h2 className="font-display text-3xl md:text-4xl font-extrabold tracking-tight leading-none mb-4">
                    {project.title}
                  </h2>
                  <p className="text-sm md:text-base leading-relaxed text-[#0D0D0D]/85 mb-6">
                    {project.summary[lang]}
                  </p>

                  <div className="border-t border-[#D5D5D2] pt-5 mb-6">
                    <div className="font-mono-tech text-[11px] tracking-widest text-[#0D0D0D]/60 mb-2">
                      {copy.arch}
                    </div>
                    <p className="text-sm leading-relaxed text-[#0D0D0D]/80">
                      {project.architecture[lang]}
                    </p>
                  </div>

                  <div className="border-t border-[#D5D5D2] pt-5">
                    <div className="font-mono-tech text-[11px] tracking-widest text-[#0D0D0D]/60 mb-3">
                      {copy.highlights}
                    </div>
                    <ul className="space-y-2">
                      {project.highlights[lang].map((item, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-sm text-[#0D0D0D]/90"
                        >
                          <span className="font-mono-tech text-xs font-bold mt-0.5">
                            0{idx + 1}
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-8 pt-4 border-t border-[#D5D5D2] flex justify-end">
                  <button
                    onClick={onClose}
                    className="font-mono-tech text-xs px-4 py-2 border border-[#0D0D0D] hover:bg-[#0D0D0D] hover:text-[#F2F2F0] transition-colors cursor-pointer"
                  >
                    {copy.closeBtn}
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};