import { motion } from 'framer-motion';
import GreenwoodSection from './GreenwoodSection';

// Removed - using inline variants for precise control

const GreenwoodHighlights = ({ highlights }) => {
  if (!highlights?.length) return null;

  const iconMap = {
    'Land Area': { icon: '🌳', gradient: 'from-green-400 to-green-600' },
    'No of Flats': { icon: '🏠', gradient: 'from-blue-400 to-blue-600' },
    'Structure': { icon: '🏗️', gradient: 'from-gray-400 to-gray-600' },
    'Parking Levels': { icon: '🚗', gradient: 'from-purple-400 to-purple-600' },
    'Unit Sizes': { icon: '📏', gradient: 'from-yellow-400 to-yellow-600' },
    'Configurations': { icon: '🛏️', gradient: 'from-pink-400 to-pink-600' },
    'Club House': { icon: '🏛️', gradient: 'from-indigo-400 to-indigo-600' },
    'Price': { icon: '💰', gradient: 'from-amber-400 to-amber-600' },
  };

  return (
    <GreenwoodSection
      id="highlights"
      title="Key Highlights"
      subtitle="Every facet of Green Wood Heights is curated to orchestrate wellness, productivity and high-touch experiences."
      background="bg-transparent"
    >
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 md:gap-5 max-w-7xl mx-auto" style={{ gridTemplateRows: 'repeat(2, 1fr)' }}>
        {highlights.slice(0, 8).map((item, index) => {
          const iconData = iconMap[item.title] || { icon: '🏢', gradient: 'from-amber-400 to-amber-600' };
          return (
            <motion.div
              key={item.title}
              custom={index}
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1], delay: index * 0.08 } }}
              viewport={{ once: true, amount: 0.2 }}
              className="group relative overflow-hidden rounded-xl p-4 md:p-5 border-2 border-amber-200/60 bg-white shadow-md hover:shadow-lg hover:border-amber-300/80 transition-all duration-300 flex flex-col items-center text-center"
            >
              <div className="flex flex-col items-center gap-2 md:gap-3 w-full">
                {/* ICON */}
                <div 
                  className={`w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300 bg-gradient-to-br ${iconData.gradient} shadow-md`}
                >
                  <span className="text-xl md:text-2xl">{iconData.icon}</span>
                </div>
                {/* NUMBER */}
                <span 
                  className="font-serif text-2xl md:text-3xl font-bold leading-none text-gray-800"
                >
                  {item.value || '—'}{item.suffix || ''}
                </span>
                {/* LABEL */}
                <p 
                  className="text-xs md:text-sm mt-1 uppercase tracking-wide font-medium leading-tight text-gray-600"
                >
                  {item.title}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </GreenwoodSection>
  );
};

export default GreenwoodHighlights;
