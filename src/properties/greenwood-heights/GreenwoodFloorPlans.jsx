import GreenwoodSection from './GreenwoodSection';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { useMemo } from 'react';

const GreenwoodFloorPlans = ({ floorPlans, onImageExpand }) => {
  const floorPlanImages = useMemo(() => [
    {
      src: '/images/Greenwood Heights/GWH_Floor Plans New I II & VI.jpg',
      label: 'FLOOR PLANS - TYPE I, II & VI'
    },
    {
      src: '/images/Greenwood Heights/GWH_Floor Plans New III IV & V.jpg',
      label: 'FLOOR PLANS - TYPE III, IV & V'
    }
  ], []);

  return (
    <GreenwoodSection
      id="floor-plans"
      eyebrow=""
      title="FLOOR PLAN"
      subtitle=""
      background="bg-transparent"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {floorPlanImages.map((plan, index) => (
          <motion.div
            key={plan.src}
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1], delay: index * 0.15 } }}
            viewport={{ once: true, amount: 0.2 }}
            whileHover={{ scale: 1.03, y: -5, transition: { duration: 0.3 } }}
            className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm hover:shadow-lg cursor-pointer group transition-all duration-300"
            onClick={() => onImageExpand(plan.src, plan.label)}
          >
            <Image
              src={plan.src}
              alt={plan.label}
              width={1200}
              height={500}
              className="w-full h-[400px] md:h-[500px] object-cover transition-transform duration-300 group-hover:scale-[1.02]"
              loading={index === 0 ? 'eager' : 'lazy'}
            />
          </motion.div>
        ))}
      </div>

    </GreenwoodSection>
  );
};

export default GreenwoodFloorPlans;
