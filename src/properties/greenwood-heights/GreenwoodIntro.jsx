import { motion } from 'framer-motion';
import Link from 'next/link';
import CountUp from 'react-countup';

const textContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.8,
      ease: [0.25, 0.1, 0.25, 1],
      staggerChildren: 0.12,
      delayChildren: 0.25,
    },
  },
};

const textItemVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.25, 0.1, 0.25, 1] } },
};

const GreenwoodIntro = ({ hero, actions }) => {
  const heroActions = (
    Array.isArray(actions) ? actions : []
  ).filter(Boolean);

  return (
    <div className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16"
          variants={textContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <div className="flex flex-col gap-6">
            {hero?.subtitle && (
              <motion.span
                variants={textItemVariants}
                className="font-sans self-start rounded-full bg-blue-50 px-4 py-2 text-xs font-medium uppercase tracking-widest text-blue-600"
              >
                {hero.subtitle}
              </motion.span>
            )}
            <motion.h1
              variants={textItemVariants}
              className="font-serif text-4xl font-semibold leading-tight tracking-tight text-charcoal sm:text-5xl lg:text-[3.3rem]"
            >
              {hero?.title || 'Opti Realty Property'}
            </motion.h1>
            {hero?.description && (
              <motion.p
                variants={textItemVariants}
                className="text-base leading-relaxed text-dark-gray md:text-lg"
              >
                {hero.description}
              </motion.p>
            )}
            <motion.div
              variants={textItemVariants}
              className="flex flex-wrap gap-3 text-xs font-medium uppercase tracking-wider text-blue-700"
            >
              <span className="rounded-full bg-blue-50 px-4 py-2">{hero?.location}</span>
              <span className="rounded-full bg-blue-50 px-4 py-2">Opti Realty Cashback Advantage</span>
            </motion.div>
            {heroActions.length > 0 && (
              <motion.div variants={textItemVariants} className="mt-4 flex flex-wrap gap-3">
                {heroActions.map((action) => (
                  <Link key={action.id || action.label} href={action.href || '#'} legacyBehavior>
                    <a
                      className={`inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-semibold tracking-wide transition ${
                        action?.id === 'price'
                          ? 'bg-gradient-to-r from-blue-600 to-blue-500 text-white hover:from-blue-500 hover:to-blue-600'
                          : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {action.label}
                    </a>
                  </Link>
                ))}
              </motion.div>
            )}
          </div>

          {hero?.metrics?.length > 0 && (
            <motion.div
              className="grid gap-4 sm:grid-cols-2"
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: { staggerChildren: 0.1, delayChildren: 0.2 },
                },
              }}
            >
              {hero.metrics.map((metric) => (
                <motion.div
                  key={metric.label}
                  variants={textItemVariants}
                  className="group relative overflow-hidden rounded-3xl border border-slate-200/70 bg-slate-50/80 p-5 text-left transition-transform duration-500 ease-[cubic-bezier(0.25,0.1,0.25,1)] hover:-translate-y-1"
                >
                  <div className="relative text-left">
                                        <div className="text-xs uppercase tracking-wider text-soft-gray">{metric.label}</div>
                                        <div className="mt-3 flex items-end gap-1 font-serif text-3xl font-semibold text-charcoal">
                      <CountUp end={metric.value} duration={2} decimals={Number.isInteger(metric.value) ? 0 : 1} />
                      {metric.suffix}
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default GreenwoodIntro;
