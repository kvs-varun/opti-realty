import { motion } from 'framer-motion';
import { useCallback } from 'react';
import Image from 'next/image';
import GreenwoodSection from './GreenwoodSection';

const GreenwoodClubhouse = ({ clubhouse, onImageExpand }) => {
  if (!clubhouse) return null;

  const handleClick = useCallback(() => {
    if (onImageExpand) {
      onImageExpand('/images/Greenwood Heights/GWH_Clubhouse_dummy.jpg', 'Clubhouse');
    }
  }, [onImageExpand]);

  return (
    <GreenwoodSection
      id="clubhouse"
      eyebrow=""
      title="CLUBHOUSE"
      subtitle=""
      background="bg-transparent"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 30 }}
        whileInView={{ opacity: 1, scale: 1, y: 0, transition: { duration: 0.7, ease: [0.25, 0.1, 0.25, 1] } }}
        viewport={{ once: true, amount: 0.3 }}
        whileHover={{ scale: 1.02, transition: { duration: 0.3 } }}
        className="relative w-full overflow-hidden rounded-2xl shadow-lg group cursor-pointer"
        onClick={handleClick}
      >
        <Image
          src="/images/Greenwood Heights/GWH_Clubhouse_dummy.jpg"
          alt="Greenwood Heights clubhouse with premium amenities"
          width={1920}
          height={600}
          className="w-full h-[500px] md:h-[600px] object-cover transition-transform duration-700 group-hover:scale-110"
          loading="lazy"
        />
      </motion.div>
    </GreenwoodSection>
  );
};

export default GreenwoodClubhouse;
