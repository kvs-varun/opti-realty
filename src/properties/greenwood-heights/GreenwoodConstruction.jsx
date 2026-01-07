import GreenwoodSection from './GreenwoodSection';
import { motion } from 'framer-motion';

const GreenwoodConstruction = ({ construction }) => {
  if (!construction) return null;

  return (
    <GreenwoodSection
      id="construction"
      eyebrow="Progress"
      title="Construction Details"
      subtitle={construction.summary}
      background="bg-gradient-to-b from-white via-slate-50 to-blue-50/30"
    >
      <div className="grid gap-6 md:grid-cols-3">
        {construction.milestones?.map((milestone, index) => (
          <motion.div
            key={milestone.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{
              opacity: 1,
              y: 0,
              transition: { duration: 0.7, ease: [0.25, 0.1, 0.25, 1], delay: index * 0.08 },
            }}
            viewport={{ once: true, amount: 0.3 }}
            className="flex h-full flex-col justify-between rounded-3xl border border-blue-100/70 bg-white p-6 shadow-lg shadow-blue-100/30"
          >
            <div>
              <div className="text-xs uppercase tracking-[0.3em] text-blue-500">{milestone.quarter}</div>
              <div className="mt-3 text-lg font-semibold text-blue-900">{milestone.title}</div>
              <div className="mt-1 text-sm font-medium text-emerald-600">{milestone.status}</div>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">{milestone.description}</p>
            </div>
            <div className="mt-6 h-px w-full bg-gradient-to-r from-transparent via-blue-200 to-transparent" />
          </motion.div>
        ))}
      </div>
    </GreenwoodSection>
  );
};

export default GreenwoodConstruction;
