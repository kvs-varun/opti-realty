import { motion } from 'framer-motion';
import Image from 'next/image';
import { useCallback } from 'react';
import GreenwoodSection from './GreenwoodSection';

const GreenwoodOverview = ({ overview, price, cashback, onImageExpand }) => {
  if (!overview) return null;

  const handleImageClick = useCallback(() => {
    if (onImageExpand) {
      onImageExpand('/images/Greenwood Heights/Greenwood_homepage.jpeg', 'Greenwood Heights');
    }
  }, [onImageExpand]);

  return (
    <GreenwoodSection
      id="about"
      eyebrow=""
      title={overview.headline}
      subtitle=""
      background="bg-transparent"
    >
      <div className="grid gap-12 lg:grid-cols-2 items-start">
        {/* Text Block */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0, transition: { duration: 0.7, ease: [0.25, 0.1, 0.25, 1] } }}
          viewport={{ once: true, amount: 0.3 }}
          className="space-y-5 text-base leading-relaxed text-slate-700"
        >
          {overview.paragraphs?.map((paragraph, idx) => (
            <motion.p
              key={paragraph}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0, transition: { duration: 0.5, delay: idx * 0.15 } }}
              viewport={{ once: true }}
              className="text-slate-700"
            >
              {paragraph}
            </motion.p>
          ))}
        </motion.div>
        {/* Image Block */}
        <motion.div
          initial={{ opacity: 0, x: 30, scale: 0.95 }}
          whileInView={{ opacity: 1, x: 0, scale: 1, transition: { duration: 0.7, ease: [0.25, 0.1, 0.25, 1] } }}
          viewport={{ once: true, amount: 0.3 }}
          whileHover={{ scale: 1.02, transition: { duration: 0.3 } }}
          className="relative overflow-hidden rounded-2xl shadow-lg group cursor-pointer"
          onClick={handleImageClick}
        >
          <Image
            src="/images/Greenwood Heights/GWH_WIP.jpeg"
            alt="Greenwood Heights premium residential project overview"
            width={1200}
            height={500}
            className="w-full h-[400px] md:h-[500px] object-cover transition-transform duration-700 group-hover:scale-110"
            loading="lazy"
          />
        </motion.div>
      </div>
    </GreenwoodSection>
  );
};

export default GreenwoodOverview;
