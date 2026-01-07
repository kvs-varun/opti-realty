import { motion } from 'framer-motion';

const GreenwoodSection = ({
  id,
  eyebrow,
  title,
  subtitle,
  children,
  background = 'bg-transparent',
  divider = false,
  dark = false,
}) => {
  const sectionClasses = [background, 'py-16 md:py-20 lg:py-24'];
  if (divider) {
    sectionClasses.push('border-b border-slate-200/50');
  }

  return (
    <section id={id} className={sectionClasses.join(' ')}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } }}
          viewport={{ once: true, amount: 0.2 }}
        >
          {eyebrow && (
            <div className="mb-4">
              <span className={`inline-flex items-center rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-wider ${
                dark ? 'bg-white/15 text-white' : 'bg-blue-50 text-blue-700'
              }`}
              >
                {eyebrow}
              </span>
            </div>
          )}
          {title && (
            <h2 className={`mb-4 text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-center font-serif ${dark ? 'text-white' : 'text-gray-900'}`}>
              {title}
            </h2>
          )}
          {subtitle && (
            <p className={`mb-12 max-w-3xl mx-auto text-center text-sm md:text-base leading-relaxed ${dark ? 'text-slate-200' : 'text-gray-600'}`}>
              {subtitle}
            </p>
          )}
        </motion.div>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1, transition: { duration: 0.5, ease: 'easeOut', delay: 0.1 } }}
          viewport={{ once: true, amount: 0.1 }}
          className="mt-12 md:mt-16 lg:mt-20"
        >
          {children}
        </motion.div>
      </div>
    </section>
  );
};

export default GreenwoodSection;
