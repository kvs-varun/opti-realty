import { motion } from 'framer-motion';
import { FiUsers, FiShield, FiThumbsUp, FiCpu, FiFeather } from 'react-icons/fi';

const reasons = [
  {
    icon: FiUsers,
    title: 'Customer Focus',
    description: 'Our approach centres on listening and delivering — from personalised floor plans to flexible payment options. We design homes with real lifestyles in mind and provide dedicated support through buying and after-sales care.',
    align: 'left',
  },
  {
    icon: FiShield,
    title: 'Transparency',
    description: 'Clear timelines, fair pricing, and complete documentation are standard. We share regular progress updates, RERA compliant disclosures, and open communication so you can make confident decisions.',
    align: 'right',
  },
  {
    icon: FiThumbsUp,
    title: 'Trust',
    description: 'Built over years through consistent delivery, strict quality checks, and long-term relationships. Our warranty programs, verified suppliers, and customer testimonials reinforce the trust customers place in us.',
    align: 'center',
  },
  {
    icon: FiCpu,
    title: 'Innovation',
    description: 'We use modern construction methods, smart home integrations, and thoughtful design to create efficient, future-ready living spaces that enhance daily life and long-term value.',
    align: 'left',
  },
  {
    icon: FiFeather,
    title: 'Sustainability',
    description: 'Environment-first planning, energy-efficient systems, and landscaped open spaces are incorporated to reduce footprint and improve wellbeing — we build with responsibility and resilience.',
    align: 'right',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2, delayChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
};

const Features = () => {
  return (
    <div className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-charcoal relative inline-block">
            5 Reasons To Choose Opti Realty
            <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 h-1 w-24 bg-blue-500 rounded-full" />
          </h2>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-12 items-start"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {reasons.map((reason, index) => (
            <motion.div
              key={reason.title}
              variants={itemVariants}
              className={`flex gap-6 items-start ${
                reason.align === 'center' ? 'md:col-span-2 md:justify-center md:max-w-lg md:mx-auto' : ''
              }`}
            >
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-14 w-14 rounded-full bg-blue-50 text-blue-500">
                  <reason.icon className="h-7 w-7" />
                </div>
              </div>
              <div>
                <h3 className="text-xl md:text-2xl font-bold text-charcoal">{reason.title}</h3>
                <p className="mt-2 text-sm md:text-base text-dark-gray leading-relaxed">{reason.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default Features;
