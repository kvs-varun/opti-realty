import { AnimatePresence, motion } from 'framer-motion';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { FiMail, FiPhone, FiChevronRight } from 'react-icons/fi';

const variants = {
  primary: 'bg-gradient-to-r from-blue-600 to-blue-500 text-white hover:from-blue-500 hover:to-blue-600',
  secondary: 'bg-white/95 text-blue-700 border border-blue-100 hover:bg-white shadow-sm',
  outline: 'border border-blue-200 bg-white/70 text-blue-800 hover:bg-blue-50',
  ghost: 'bg-white/90 text-blue-900 hover:bg-blue-50 shadow-sm',
};

const GreenwoodCTA = ({ cta, isOpen, onClose, onOpen }) => {
  const [headerHeight, setHeaderHeight] = useState(88);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const measure = () => {
      const headerEl = document.querySelector('header');
      if (headerEl) setHeaderHeight(headerEl.getBoundingClientRect().height);
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);
  if (!cta) return null;

  const { enquiryNumber, email, actions } = cta;

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.aside
            key="cta-panel"
            initial={{ opacity: 0, x: 40, scale: 0.98 }}
            animate={{ opacity: 1, x: 0, scale: 1, transition: { duration: 0.4, ease: [0.25, 0.1, 0.25, 1] } }}
            exit={{ opacity: 0, x: 40, scale: 0.98, transition: { duration: 0.3, ease: [0.4, 0, 0.2, 1] } }}
            className="pointer-events-auto fixed right-6 z-40 hidden w-[280px] flex-col gap-4 rounded-3xl border border-white/25 bg-white/85 p-6 shadow-[0_24px_60px_rgba(15,23,42,0.18)] backdrop-blur-xl lg:flex"
            style={{ top: `${headerHeight + 24}px` }}
          >
            <div className="flex items-start justify-between">
              <div>
                                <div className="font-sans text-xs font-medium uppercase tracking-widest text-soft-gray">Enquire Now</div>
                                <p className="mt-2 font-sans text-sm font-medium text-charcoal">Opti Realty Advisory Desk</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="rounded-full bg-blue-50 px-2 py-1 text-xs font-semibold text-blue-600 transition hover:bg-blue-100"
                aria-label="Close enquiry panel"
              >
                ✕
              </button>
            </div>

                        <div className="space-y-2 font-sans text-sm text-charcoal">
              {enquiryNumber && (
                <a
                  href={`tel:${enquiryNumber.replace(/[^0-9+]/g, '')}`}
                  className="flex items-center gap-2 rounded-2xl border border-blue-100 bg-blue-50/60 px-4 py-2 font-semibold text-blue-700 transition hover:border-blue-200 hover:bg-blue-50"
                >
                  <FiPhone className="h-4 w-4" />
                  {enquiryNumber}
                </a>
              )}
              {email && (
                <a
                  href={`mailto:${email}`}
                  className="flex items-center gap-2 rounded-2xl border border-blue-100 bg-white px-4 py-2 text-blue-600 transition hover:bg-blue-50"
                >
                  <FiMail className="h-4 w-4" />
                  {email}
                </a>
              )}
            </div>

            <div className="grid gap-2">
              {actions?.map((action) => (
                <Link key={action.id} href={action.href || '#'} legacyBehavior>
                  <a
                    className={`group inline-flex items-center justify-between rounded-full px-4 py-3 font-sans text-sm font-semibold tracking-wide transition ${
                      variants[action.variant] || variants.secondary
                    }`}
                  >
                    <span>{action.label}</span>
                    <FiChevronRight className="h-4 w-4 opacity-70 transition group-hover:translate-x-0.5" />
                  </a>
                </Link>
              ))}
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {!isOpen && (
          <motion.button
            key="cta-reopen-desktop"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0, transition: { duration: 0.3, ease: [0.25, 0.1, 0.25, 1] } }}
            exit={{ opacity: 0, x: 20, transition: { duration: 0.2, ease: [0.4, 0, 0.2, 1] } }}
            type="button"
            onClick={onOpen}
            className="pointer-events-auto fixed right-6 z-30 hidden items-center gap-2 rounded-full bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-blue-300/40 transition hover:bg-blue-700 lg:inline-flex"
            style={{ top: `${headerHeight + 24}px` }}
          >
            Enquire
          </motion.button>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={onOpen}
        className={`fixed bottom-6 right-6 z-40 inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold shadow-lg transition lg:hidden ${
          isOpen ? 'translate-y-24 opacity-0 pointer-events-none' : 'bg-blue-600 text-white hover:bg-blue-700'
        }`}
      >
        Enquire Now
      </button>
    </>
  );
};

export default GreenwoodCTA;
