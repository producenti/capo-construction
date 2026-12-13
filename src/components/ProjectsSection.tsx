import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUp, ArrowDown, X, FileText, MapPin, Calendar, Building2 } from 'lucide-react';
import { PROJECTS_DATA, COMPANY_DETAILS } from '../data/companyData';
import { useLanguage } from '../context/LanguageContext';

interface ProjectsSectionProps {
  onNavigateContact: () => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ onNavigateContact }) => {
  const { lang, t } = useLanguage();
  const [selectedProjectIndex, setSelectedProjectIndex] = useState<number | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const isAl = lang === 'AL';
  const total = PROJECTS_DATA.length;
  const activeProject = selectedProjectIndex !== null ? PROJECTS_DATA[selectedProjectIndex] ?? null : null;
  const activeNumber = selectedProjectIndex !== null ? String(selectedProjectIndex + 1).padStart(2, '0') : '';
  const activeGallery = activeProject?.galleryImages ?? [];
  const lightboxImage = lightboxIndex !== null ? activeGallery[lightboxIndex] ?? null : null;

  const handlePrev = () => {
    if (selectedProjectIndex !== null && total > 0) {
      setSelectedProjectIndex((selectedProjectIndex - 1 + total) % total);
      setLightboxIndex(null);
    }
  };

  const handleNext = () => {
    if (selectedProjectIndex !== null && total > 0) {
      setSelectedProjectIndex((selectedProjectIndex + 1) % total);
      setLightboxIndex(null);
    }
  };

  const handlePrevPhoto = () => {
    if (lightboxIndex !== null && activeGallery.length > 0) {
      setLightboxIndex((lightboxIndex - 1 + activeGallery.length) % activeGallery.length);
    }
  };

  const handleNextPhoto = () => {
    if (lightboxIndex !== null && activeGallery.length > 0) {
      setLightboxIndex((lightboxIndex + 1) % activeGallery.length);
    }
  };

  // Keyboard navigation when slide-in or photo lightbox is open
  useEffect(() => {
    if (selectedProjectIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (lightboxIndex !== null) {
          setLightboxIndex(null);
        } else {
          setSelectedProjectIndex(null);
        }
        return;
      }

      if (lightboxIndex !== null) {
        if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') handlePrevPhoto();
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') handleNextPhoto();
      } else {
        if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') handlePrev();
        if (e.key === 'ArrowDown' || e.key === 'ArrowRight') handleNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProjectIndex, total, lightboxIndex, activeGallery.length]);

  return (
    <section id="projects" className="relative py-24 sm:py-32 px-4 sm:px-8 border-t border-white/5 bg-[#0A0A0C]">
      <div className="max-w-7xl mx-auto">

        {/* Header Block with Monumental Outline Number 02 */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex items-start sm:items-center gap-4 sm:gap-8"
          >
            <span className="text-6xl sm:text-8xl md:text-9xl font-condensed text-outline-white select-none shrink-0 leading-none">
              02
            </span>
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className="w-6 h-px bg-white/30" />
                <span className="text-xs font-mono tracking-widest uppercase text-neutral-400">
                  {isAl ? 'EKSPOZITA E PROJEKTEVE NGA CV ZYRTARE' : 'PORTFOLIO EXHIBIT FROM OFFICIAL CV'}
                </span>
              </div>
              <h2 className="text-3xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold text-white tracking-tighter uppercase leading-[1.02]">
                {t.projects.titleMain} <span className="text-gradient">{t.projects.titleAccent}</span>
              </h2>
            </div>
          </motion.div>

          <div className="flex flex-col gap-4 max-w-md">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-sm sm:text-base text-neutral-400 font-light"
            >
              {t.projects.desc}
            </motion.p>

            <a
              href={COMPANY_DETAILS.pdfCatalogUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full glass-card border border-white/20 text-xs font-mono text-white hover:bg-white/10 transition-all w-fit"
            >
              <FileText className="w-4 h-4 text-neutral-300" />
              <span>{t.hero.btnDownloadCatalog}</span>
            </a>
          </div>
        </div>

        {/* Clean Full-Width Projects List (Matching Section 03 style) */}
        <div className="border-t border-white/10 flex flex-col">
          {PROJECTS_DATA.map((project, index) => (
            <div
              key={project.id}
              className="border-b border-white/10 transition-colors hover:bg-white/[0.02]"
            >
              <button
                type="button"
                onClick={() => setSelectedProjectIndex(index)}
                className="w-full py-5 sm:py-6 flex items-center justify-between gap-4 sm:gap-6 text-left group cursor-pointer"
              >
                <div className="flex items-center gap-4 sm:gap-6 min-w-0">
                  <div className="w-20 h-14 sm:w-28 sm:h-18 md:w-32 md:h-20 rounded-xl overflow-hidden border border-white/10 bg-neutral-900 shrink-0 flex items-center justify-center">
                    {project.image ? (
                      <img
                        src={project.image}
                        alt={isAl ? project.nameAl : project.name}
                        className="w-full h-full object-cover object-center filter contrast-[1.05] group-hover:scale-105 transition-transform duration-500 ease-out"
                      />
                    ) : (
                      <span
                        className="text-2xl sm:text-3xl font-condensed text-outline-red select-none leading-none tracking-tight"
                        style={{ WebkitTextStroke: '1px #DB192E' }}
                      >
                        {String(index + 1).padStart(2, '0')}
                      </span>
                    )}
                  </div>
                  <div className="min-w-0">
                    <span className="block text-lg sm:text-2xl md:text-3xl font-semibold tracking-tight text-white group-hover:text-neutral-300 transition-colors leading-snug">
                      {isAl ? project.nameAl : project.name}
                    </span>
                    <span className="md:hidden block text-[11px] font-mono text-neutral-500 mt-1">
                      {project.location} • {project.year}
                    </span>
                  </div>
                </div>

                <div className="shrink-0 flex items-center gap-5">
                  <span className="hidden md:inline-block text-xs font-mono text-neutral-500 group-hover:text-neutral-400 transition-colors">
                    {project.location} • {project.year}
                  </span>
                  <ArrowRight className="w-6 h-6 stroke-[1.5] text-neutral-400 group-hover:translate-x-2 group-hover:text-white transition-all duration-300" />
                </div>
              </button>
            </div>
          ))}
        </div>

      </div>

      {/* Monadnock-Style Slide-In Detail Experience (Matching Section 03) */}
      <AnimatePresence>
        {selectedProjectIndex !== null && activeProject && (
          <div className="fixed inset-0 z-50 flex justify-end">
            {/* Blurred Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              onClick={() => setSelectedProjectIndex(null)}
              className="fixed inset-0 bg-black/60 backdrop-blur-md cursor-pointer"
            />

            {/* Slide-In Main Container from Right */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 1.05, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 w-full lg:w-[94vw] xl:w-[92vw] h-full flex bg-[#EAE6DF] text-[#121214] shadow-2xl overflow-hidden"
            >
              {/* Left Control Strip with (X) and (↑ / ↓) */}
              <div className="w-14 sm:w-18 md:w-22 shrink-0 h-full border-r border-black/10 flex flex-col justify-between items-center py-6 sm:py-8 bg-[#E2DDD5]/70 select-none">
                {/* Top Close (X) button */}
                <button
                  type="button"
                  onClick={() => setSelectedProjectIndex(null)}
                  className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-black/25 hover:border-black flex items-center justify-center text-black/70 hover:text-black hover:bg-black/5 transition-all cursor-pointer"
                  aria-label="Close"
                  title="Close (Esc)"
                >
                  <X className="w-4 h-4 sm:w-5 sm:h-5" />
                </button>

                {/* Bottom Up / Down Arrows */}
                <div className="flex flex-col gap-2.5">
                  <button
                    type="button"
                    onClick={handlePrev}
                    className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-black/25 hover:border-black flex items-center justify-center text-black/70 hover:text-black hover:bg-black/5 transition-all cursor-pointer"
                    aria-label="Previous project"
                    title="Previous project"
                  >
                    <ArrowUp className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-black/25 hover:border-black flex items-center justify-center text-black/70 hover:text-black hover:bg-black/5 transition-all cursor-pointer"
                    aria-label="Next project"
                    title="Next project"
                  >
                    <ArrowDown className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
                  </button>
                </div>
              </div>

              {/* Main Content Area (Text on left, Monumental Red Number on right) */}
              <div className="flex-1 h-full flex flex-col lg:flex-row overflow-y-auto lg:overflow-hidden">

                {/* Left Text Column */}
                <div className="flex-1 p-6 sm:p-10 md:p-12 lg:p-16 overflow-y-auto flex flex-col justify-between">
                  <div>
                    {/* Subtle Project Meta Row */}
                    <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-mono uppercase tracking-wider text-[#5A5A62] mb-4">
                      <span className="flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-[#DB192E]" />
                        {activeProject.location}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-[#DB192E]" />
                        {activeProject.year}
                      </span>
                      {activeProject.client && (
                        <span className="flex items-center gap-1.5">
                          <Building2 className="w-3.5 h-3.5 text-[#DB192E]" />
                          {activeProject.client}
                        </span>
                      )}
                    </div>

                    {/* Monumental Headline */}
                    <motion.h2
                      key={`title-${activeProject.id}`}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                      className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-condensed font-extrabold uppercase tracking-tight text-[#121214] leading-[0.94] mb-6 sm:mb-8"
                    >
                      {isAl ? activeProject.nameAl : activeProject.name}
                    </motion.h2>

                    {/* Editorial Paragraph */}
                    <motion.p
                      key={`desc-${activeProject.id}`}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                      className="text-base sm:text-lg md:text-xl text-[#26262A] font-normal leading-relaxed mb-8 sm:mb-10 max-w-2xl"
                    >
                      {isAl ? activeProject.fullDescriptionAl : activeProject.fullDescription}
                    </motion.p>

                    {/* Subtitle */}
                    <p className="text-xs sm:text-sm font-bold text-[#121214] uppercase tracking-wider mb-5">
                      {t.modal.specs}:
                    </p>

                    {/* 2-Column Numbered Specifications */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-5 max-w-3xl">
                      {(isAl ? activeProject.specsAl : activeProject.specs).map((spec, sIdx) => (
                        <div key={sIdx} className="flex items-start gap-3">
                          <span className="text-xs font-mono font-bold text-[#76767E] shrink-0 mt-0.5">
                            {String(sIdx + 1).padStart(2, '0')}
                          </span>
                          <p className="text-xs sm:text-[13px] text-[#303035] leading-relaxed">
                            {spec}
                          </p>
                        </div>
                      ))}
                    </div>

                    {/* Compact Site Photo Thumbnails (Clickable to view full size) */}
                    {activeProject.galleryImages && activeProject.galleryImages.length > 0 && (
                      <div className="mt-8 pt-6 border-t border-black/10 max-w-3xl">
                        <p className="text-xs font-mono uppercase tracking-wider text-[#5A5A62] mb-3">
                          {t.modal.galleryTitle}
                        </p>
                        <div className="flex items-center gap-2.5 overflow-x-auto pb-1 no-scrollbar">
                          {activeProject.galleryImages.map((imgUrl, idx) => (
                            <button
                              key={idx}
                              type="button"
                              onClick={() => setLightboxIndex(idx)}
                              className="w-20 h-14 shrink-0 overflow-hidden border border-black/15 hover:border-[#DB192E] transition-all cursor-pointer group"
                              title={isAl ? 'Shiko foton e plotë' : 'View full photo'}
                            >
                              <img
                                src={imgUrl}
                                alt={`${isAl ? activeProject.nameAl : activeProject.name} ${idx + 1}`}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                              />
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Bottom Action Bar */}
                  <div className="pt-8 mt-8 border-t border-black/10 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedProjectIndex(null);
                        onNavigateContact();
                      }}
                      className="px-7 py-3 rounded-full bg-[#121214] hover:bg-black text-white text-xs font-mono uppercase tracking-wider transition-all flex items-center gap-2 cursor-pointer shadow-lg hover:scale-[1.02] active:scale-95"
                    >
                      <span>{t.modal.inquireBtn}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>

                    <span className="text-xs font-mono text-neutral-500 hidden sm:inline-block">
                      CAPO CONSTRUCTION • {activeNumber} / {String(total).padStart(2, '0')}
                    </span>
                  </div>
                </div>

                {/* Right Column: Monumental Outlined Number matching Section 03 style */}
                <div className="w-full lg:w-[42%] xl:w-[45%] h-64 sm:h-80 lg:h-full relative overflow-hidden bg-[#E2DDD5]/40 border-t lg:border-t-0 lg:border-l border-black/10 flex flex-col items-center justify-center select-none shrink-0 p-8">
                  {/* Subtle Architectural Crosshair Lines */}
                  <div className="absolute inset-0 pointer-events-none opacity-40">
                    <div className="absolute top-1/2 left-0 right-0 h-px bg-black/10" />
                    <div className="absolute left-1/2 top-0 bottom-0 w-px bg-black/10" />
                  </div>

                  {/* Monumental Outlined Number in Signature Red */}
                  <motion.span
                    key={`number-${activeProject.id}`}
                    initial={{ opacity: 0, scale: 0.9, y: 15 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                    className="text-[12rem] sm:text-[18rem] md:text-[22rem] lg:text-[26rem] xl:text-[32rem] font-condensed text-outline-red select-none leading-none tracking-tight relative z-10"
                    style={{ WebkitTextStroke: '2px #DB192E' }}
                  >
                    {activeNumber}
                  </motion.span>
                </div>

              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Photo Lightbox with Next/Prev Navigation */}
      <AnimatePresence>
        {lightboxImage && lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-[60] bg-black/92 backdrop-blur-md flex items-center justify-center p-4 sm:p-10 cursor-pointer select-none"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              className="absolute top-6 right-6 z-20 w-11 h-11 rounded-full border border-white/25 hover:border-white bg-black/40 flex items-center justify-center text-white/80 hover:text-white transition-all cursor-pointer"
              aria-label="Close photo"
              title="Close (Esc)"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Previous Photo Button (←) */}
            {activeGallery.length > 1 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handlePrevPhoto();
                }}
                className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full border border-white/20 hover:border-white bg-black/50 hover:bg-black/80 flex items-center justify-center text-white/80 hover:text-white transition-all cursor-pointer group"
                aria-label="Previous photo"
                title={isAl ? 'Fotoja e mëparshme' : 'Previous photo'}
              >
                <ArrowLeft className="w-5 h-5 stroke-[1.5] group-hover:-translate-x-0.5 transition-transform" />
              </button>
            )}

            {/* Active Photo */}
            <motion.img
              key={lightboxImage}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              src={lightboxImage}
              alt={activeProject ? (isAl ? activeProject.nameAl : activeProject.name) : 'Project photo'}
              onClick={(e) => e.stopPropagation()}
              className="max-w-[85vw] max-h-[82vh] object-contain shadow-2xl cursor-default"
            />

            {/* Next Photo Button (→) */}
            {activeGallery.length > 1 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleNextPhoto();
                }}
                className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full border border-white/20 hover:border-white bg-black/50 hover:bg-black/80 flex items-center justify-center text-white/80 hover:text-white transition-all cursor-pointer group"
                aria-label="Next photo"
                title={isAl ? 'Fotoja tjetër' : 'Next photo'}
              >
                <ArrowRight className="w-5 h-5 stroke-[1.5] group-hover:translate-x-0.5 transition-transform" />
              </button>
            )}

            {/* Photo Counter */}
            {activeGallery.length > 1 && (
              <div
                onClick={(e) => e.stopPropagation()}
                className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 px-4 py-1.5 rounded-full bg-black/60 border border-white/15 text-xs font-mono tracking-widest text-white/80"
              >
                {String(lightboxIndex + 1).padStart(2, '0')} / {String(activeGallery.length).padStart(2, '0')}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
