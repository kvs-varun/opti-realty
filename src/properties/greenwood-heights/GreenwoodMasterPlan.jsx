import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect, useCallback } from 'react';
import GreenwoodSection from './GreenwoodSection';

const GreenwoodMasterPlan = ({ masterPlan, onExpand }) => {
  const [expandedImage, setExpandedImage] = useState(null);

  if (!masterPlan) return null;

  const handleImageClick = useCallback((imageSrc, label) => {
    setExpandedImage({ src: imageSrc, label });
  }, []);

  const handleClose = useCallback(() => {
    setExpandedImage(null);
  }, []);

  // Keyboard handler for closing modal
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape' && expandedImage) {
        handleClose();
      }
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [expandedImage, handleClose]);

  return (
    <>
      <GreenwoodSection
        id="master-plan"
        eyebrow=""
        title="MASTER PLAN"
        subtitle=""
        background="bg-transparent"
      >
        <div className="grid gap-6 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] } }}
            viewport={{ once: true, amount: 0.2 }}
            whileHover={{ scale: 1.02, transition: { duration: 0.3 } }}
            className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm hover:shadow-md transition-shadow duration-300 group cursor-pointer"
            onClick={() => handleImageClick(masterPlan.image || '/images/Greenwood Heights/GWH_Layout Plan.jpg', 'MASTER PLAN')}
          >
            <Image
              src={masterPlan.image || '/images/Greenwood Heights/GWH_Layout Plan.jpg'}
              alt="Greenwood Heights master plan layout"
              width={1200}
              height={500}
              className="w-full h-[400px] md:h-[500px] object-cover transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1], delay: 0.15 } }}
            viewport={{ once: true, amount: 0.2 }}
            whileHover={{ scale: 1.02, transition: { duration: 0.3 } }}
            className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm hover:shadow-md transition-shadow duration-300 group cursor-pointer"
            onClick={() => handleImageClick('/images/Greenwood Heights/GWH_Layout Plan.jpg', 'SITE PLAN')}
          >
            <Image
              src="/images/Greenwood Heights/GWH_Layout Plan.jpg"
              alt="Greenwood Heights site plan layout"
              width={1200}
              height={500}
              className="w-full h-[400px] md:h-[500px] object-cover transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
            />
          </motion.div>
        </div>
      </GreenwoodSection>

      {/* Expanded Image Modal */}
      <AnimatePresence>
        {expandedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { duration: 0.3, ease: 'easeOut' } }}
            exit={{ opacity: 0, transition: { duration: 0.2, ease: 'easeIn' } }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-sm"
            onClick={handleClose}
          >
            {/* Image Container - Full Viewport */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1, transition: { duration: 0.4, ease: [0.25, 0.1, 0.25, 1] } }}
              exit={{ opacity: 0, scale: 0.98, transition: { duration: 0.3, ease: [0.4, 0, 0.2, 1] } }}
              className="relative w-full h-full flex items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button - Top Right of Image */}
              <motion.button
                type="button"
                onClick={handleClose}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1, transition: { delay: 0.2 } }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="absolute right-4 top-4 z-20 flex items-center justify-center w-10 h-10 rounded-full bg-white shadow-lg hover:bg-gray-100 transition-all duration-200 group"
                aria-label="Close"
              >
                <svg className="w-5 h-5 text-gray-800 group-hover:text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </motion.button>
              
              {/* Image - Full Viewport Edge to Edge */}
              <Image
                src={expandedImage.src}
                alt={expandedImage.label}
                width={2400}
                height={1800}
                className="w-full h-full object-contain"
                style={{ maxWidth: '100vw', maxHeight: '100vh' }}
                priority
                unoptimized
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default GreenwoodMasterPlan;
