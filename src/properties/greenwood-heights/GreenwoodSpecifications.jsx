import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import GreenwoodSection from './GreenwoodSection';

const GreenwoodSpecifications = ({ specifications }) => {
  const [openSection, setOpenSection] = useState(null);

  if (!specifications?.length) return null;

  return (
    <GreenwoodSection
      id="specifications"
      eyebrow=""
      title="SPECIFICATION"
      subtitle=""
      background="bg-transparent"
    >
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {specifications.map((spec, idx) => (
          <motion.div
            key={spec.title}
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1], delay: idx * 0.08 } }}
            viewport={{ once: true }}
            className="border-2 border-amber-200/60 rounded-xl bg-white overflow-hidden shadow-md hover:shadow-lg hover:border-amber-300/80 transition-shadow duration-300"
          >
            <motion.button
              type="button"
              onClick={() => setOpenSection(openSection === idx ? null : idx)}
              whileHover={{ backgroundColor: 'rgba(251, 191, 36, 0.1)' }}
              className="w-full px-8 py-6 flex items-center justify-between text-left bg-white hover:bg-amber-50/50 transition-colors duration-300"
            >
              <span className="font-semibold text-gray-800 uppercase text-sm tracking-wide">{spec.title}</span>
              <motion.span
                animate={{ rotate: openSection === idx ? 180 : 0 }}
                transition={{ duration: 0.3 }}
                className="text-slate-400 text-xl"
              >
                {openSection === idx ? '−' : '+'}
              </motion.span>
            </motion.button>
            <AnimatePresence>
              {openSection === idx && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1, transition: { duration: 0.4, ease: 'easeOut' } }}
                  exit={{ height: 0, opacity: 0, transition: { duration: 0.3 } }}
                  className="overflow-hidden"
                >
                  <div className="px-8 pb-6">
                    <ul className="space-y-2 pt-2">
                      {spec.items?.map((item, itemIdx) => (
                        <motion.li
                          key={itemIdx}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0, transition: { duration: 0.3, delay: itemIdx * 0.05 } }}
                          className="text-sm text-gray-700 flex items-start gap-2"
                        >
                          <span className="text-amber-600 mt-1">•</span>
                          <span>{item}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
          ))}
        </div>
      </div>
    </GreenwoodSection>
  );
};

export default GreenwoodSpecifications;

