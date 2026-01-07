import { motion } from 'framer-motion';
import GreenwoodSection from './GreenwoodSection';

const GreenwoodAmenities = ({ amenities }) => {
  if (!amenities?.categories?.length) return null;

  return (
    <GreenwoodSection
      id="amenities"
      eyebrow="Amenity Ecosystem"
      title={amenities.headline || 'Amenities'}
      subtitle="Curated realms for wellness, celebration, productivity and community living."
      background="bg-gradient-to-br from-slate-900 via-slate-900 to-blue-900"
      divider
      dark
    >
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {amenities.categories.map((category, idx) => (
          <motion.div
            key={category.title}
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.25, 0.1, 0.25, 1], delay: idx * 0.1 } }}
            viewport={{ once: true, amount: 0.3 }}
            className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/8 p-6 backdrop-blur"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent opacity-0 transition duration-700 hover:opacity-100" />
            <div className="relative">
                                          <h3 className="font-serif text-xl font-bold text-white">{category.title}</h3>
                                          <ul className="mt-5 space-y-3 text-sm text-blue-200">
                {category.items.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-blue-300" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>
    </GreenwoodSection>
  );
};

export default GreenwoodAmenities;
