import { motion } from 'framer-motion';

const sectionVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

const PropertySection = ({
  id,
  title,
  subtitle,
  eyebrow,
  children,
  background = 'bg-white',
  divider = true,
  fullBleed = false,
}) => {
  const sectionClasses = [background, 'py-12 md:py-16'];
  if (divider) {
    sectionClasses.push('border-b border-gray-100');
  }

  const containerClasses = fullBleed
    ? 'w-full px-6 md:px-10'
    : 'mx-auto max-w-6xl px-4 md:px-0';

  return (
    <section id={id} className={sectionClasses.join(' ')}>
      <div className={containerClasses}>
        <motion.div
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <div className="mb-6 md:mb-8">
            {eyebrow && (
              <div className="text-xs font-semibold uppercase tracking-[0.22em] text-blue-600">
                {eyebrow}
              </div>
            )}
            <h2 className="text-2xl md:text-3xl font-semibold text-gray-900">
              {title}
            </h2>
            {subtitle && (
              <p className="mt-2 text-sm md:text-base text-gray-500">{subtitle}</p>
            )}
          </div>
          {children}
        </motion.div>
      </div>
    </section>
  );
};

export default PropertySection;
