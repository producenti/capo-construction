import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';

export type CookieConsentValue = 'accepted' | null;

interface CookieBannerProps {
  consent: CookieConsentValue;
  onAccept: () => void;
}

const COOKIE_CHIPS = [
  { cx: 52, cy: 25, r: 5.2 },
  { cx: 34, cy: 40, r: 7.4 },
  { cx: 61, cy: 43, r: 4.0 },
  { cx: 29, cy: 65, r: 4.2 },
  { cx: 50, cy: 61, r: 5.5 },
  { cx: 79, cy: 60, r: 8.0 },
  { cx: 43, cy: 84, r: 6.4 },
  { cx: 69, cy: 88, r: 4.5 },
];

export const CookieBanner: React.FC<CookieBannerProps> = ({ consent, onAccept }) => {
  const { t } = useLanguage();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (consent !== null) return;

    const checkPosition = () => {
      const projectsEl = document.getElementById('projects');
      if (!projectsEl) return false;
      const rect = projectsEl.getBoundingClientRect();
      // Trigger once the visitor scrolls past Rreth Nesh into section 02 (#projects)
      if (rect.top <= window.innerHeight * 0.78) {
        setReady(true);
        return true;
      }
      return false;
    };

    const onScroll = () => {
      if (checkPosition()) {
        window.removeEventListener('scroll', onScroll);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    // Handle reload directly at/past section 02 after OpeningScreen finishes
    const initialTimer = setTimeout(() => {
      checkPosition();
    }, 2400);

    return () => {
      window.removeEventListener('scroll', onScroll);
      clearTimeout(initialTimer);
    };
  }, [consent]);

  const isVisible = consent === null && ready;

  return (
    <AnimatePresence>
      {isVisible && (
        <div className="fixed inset-0 z-[90] flex items-end justify-center pointer-events-none">
          {/* Subtle Blurred Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 bg-black/35 backdrop-blur-[4px] pointer-events-auto"
          />

          {/* Reference-Styled Matte Dark Sheet */}
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={t.cookies.title}
            initial={{ y: '100%', opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: '100%', opacity: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full sm:max-w-[390px] sm:mb-6 bg-[#131315] border-t sm:border border-white/10 rounded-t-[2.25rem] sm:rounded-[2.25rem] px-7 pt-9 pb-7 sm:px-8 sm:pt-10 sm:pb-8 shadow-[0_24px_80px_rgba(0,0,0,0.75)] pointer-events-auto text-center"
          >
            {/* Title */}
            <h3 className="text-[22px] sm:text-2xl font-bold text-white tracking-tight mb-3">
              {t.cookies.title}
            </h3>

            {/* Description */}
            <p className="text-[13px] leading-[1.45] text-neutral-300/90 max-w-[290px] mx-auto mb-7">
              {t.cookies.descPrefix}
              <span className="font-semibold text-white">{t.cookies.policyLabel}</span>
            </p>

            {/* Monochrome Tactile 3D-Style Bitten Cookie SVG */}
            <div className="w-32 h-32 mx-auto mb-8 select-none">
              <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible" aria-hidden="true">
                <defs>
                  {/* Cookie Base Gradient */}
                  <radialGradient id="cookieBaseGrad" cx="38%" cy="32%" r="72%">
                    <stop offset="0%" stopColor="#E4E4E7" />
                    <stop offset="65%" stopColor="#CFCFD4" />
                    <stop offset="100%" stopColor="#B8B8BF" />
                  </radialGradient>

                  {/* Chip Gradient */}
                  <radialGradient id="chipGrad" cx="35%" cy="30%" r="70%">
                    <stop offset="0%" stopColor="#4E4E54" />
                    <stop offset="100%" stopColor="#26262A" />
                  </radialGradient>

                  {/* Soft Diagonal Shadow Cast by Chips */}
                  <linearGradient id="chipCastShadow" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#000000" stopOpacity="0.28" />
                    <stop offset="100%" stopColor="#000000" stopOpacity="0" />
                  </linearGradient>

                  {/* Bitten Cookie Silhouette Path */}
                  <clipPath id="bittenCookieClip">
                    <path d="M 60 10 A 50 50 0 1 0 108 73 A 10.5 10.5 0 0 1 96 59 A 11.5 11.5 0 0 1 83 44 A 11 11 0 0 1 72 28 A 10 10 0 0 1 60 10 Z" />
                  </clipPath>
                </defs>

                <g clipPath="url(#bittenCookieClip)">
                  {/* Cookie Body */}
                  <circle cx="60" cy="60" r="52" fill="url(#cookieBaseGrad)" />

                  {/* Long Diagonal Cast Shadows under each chip */}
                  {COOKIE_CHIPS.map((chip, i) => (
                    <ellipse
                      key={`shadow-${i}`}
                      cx={chip.cx + chip.r * 0.85}
                      cy={chip.cy + chip.r * 0.95}
                      rx={chip.r * 1.15}
                      ry={chip.r * 0.9}
                      transform={`rotate(42 ${chip.cx + chip.r * 0.85} ${chip.cy + chip.r * 0.95})`}
                      fill="url(#chipCastShadow)"
                    />
                  ))}

                  {/* Chocolate Chips */}
                  {COOKIE_CHIPS.map((chip, i) => (
                    <circle
                      key={`chip-${i}`}
                      cx={chip.cx}
                      cy={chip.cy}
                      r={chip.r}
                      fill="url(#chipGrad)"
                    />
                  ))}
                </g>
              </svg>
            </div>

            {/* Primary Pill Accept Button */}
            <button
              type="button"
              onClick={onAccept}
              className="w-full py-3.5 rounded-full bg-[#ECECEF] hover:bg-white text-[#121214] font-medium text-[15px] tracking-tight transition-all duration-200 cursor-pointer shadow-[0_8px_24px_rgba(0,0,0,0.35)] active:scale-[0.98]"
            >
              {t.cookies.accept}
            </button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
