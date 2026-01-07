import { motion } from 'framer-motion';
import { FiMapPin, FiGrid, FiLayers, FiMaximize, FiHome, FiAward } from 'react-icons/fi';

const highlights = [
  { icon: FiMapPin, value: '2 ACRES', label: 'Total Land Area' },
  { icon: FiGrid, value: '119 FLATS', label: 'Total Units' },
  { icon: FiLayers, value: '7 FLOORS', label: 'Structure' },
  { icon: FiMaximize, value: '1220 – 1945 SFT', label: 'Unit Sizes' },
  { icon: FiHome, value: '2 & 3 BHK', label: 'Apartments' },
  { icon: FiAward, value: '9,400 SFT', label: 'Clubhouse' },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

const GreenwoodProjectHighlights = () => {
  return (
    <section id="highlights" className="relative py-24 bg-[#0D1A2E] overflow-hidden">
      <div className="absolute inset-0 bg-[url('/images/grid-bg.svg')] bg-repeat opacity-5" />
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="text-4xl font-bold text-white mb-16"
        >
          Project Highlights
        </motion.h2>

        <motion.div
          className="grid grid-cols-2 md:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {highlights.map((item) => (
            <motion.div
              key={item.label}
              variants={itemVariants}
              className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-sm"
            >
              <div className="flex items-center justify-center h-14 w-14 rounded-full bg-green-500/10 text-green-400 mx-auto mb-4">
                <item.icon className="h-7 w-7" />
              </div>
              <div className="text-2xl font-bold text-white">{item.value}</div>
              <div className="mt-1 text-sm text-green-300/80">{item.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default GreenwoodProjectHighlights;
