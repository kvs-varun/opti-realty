import { motion } from 'framer-motion';
import { FiAward, FiBarChart2, FiCheckSquare, FiLogIn, FiPercent, FiShield } from 'react-icons/fi';

const features = [
  {
    name: '50% Cashback on Property',
    description: 'Receive a guaranteed 50% cashback on your property value, making ownership more affordable than ever.',
    icon: FiPercent,
  },
  {
    name: '40% Rental Return',
    description: 'Enjoy a steady passive income with a 40% rental return, pre-rented and guaranteed.',
    icon: FiBarChart2,
  },
  {
    name: 'Only 10% Entry Cost',
    description: 'Start your real estate investment journey with just 10% of the property’s value.',
    icon: FiLogIn,
  },
  {
    name: 'RERA Registered Agreements',
    description: 'Invest with confidence through RERA registered agreements that ensure full transparency and compliance.',
    icon: FiAward,
  },
  {
    name: 'Pre-approved Legal Structure',
    description: 'Our legal framework is pre-vetted and approved, providing a secure and hassle-free investment.',
    icon: FiShield,
  },
  {
    name: 'Defined Exit Strategy',
    description: 'A clear and defined exit strategy ensures your investment is liquid and profitable in the long term.',
    icon: FiCheckSquare,
  },
];

const containerVariants = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: 'easeOut',
    },
  },
};

const Features = () => {
  return (
    <div className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-base text-blue-600 font-semibold tracking-wider uppercase">Our Unique Advantages</h2>
        <p className="mt-2 text-4xl md:text-5xl font-extrabold tracking-tight text-gray-900">
          The Opti Realty Difference
        </p>
        <p className="mt-4 max-w-2xl text-lg md:text-xl text-gray-600 mx-auto">
          We've reimagined real estate to make it more accessible, profitable, and secure for everyone.
        </p>

        <motion.div
          className="mt-16"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {features.map((feature) => (
              <motion.div
                key={feature.name}
                variants={cardVariants}
                whileHover={{ scale: 1.05, y: -5, boxShadow: '0px 15px 30px rgba(0,0,0,0.1)' }}
                transition={{ type: 'spring', stiffness: 400, damping: 17 }}
                className="bg-white p-8 rounded-xl shadow-lg h-full"
              >
                <div className="flex items-center justify-center h-16 w-16 rounded-full bg-indigo-100 text-indigo-600 mx-auto mb-6">
                  <feature.icon className="h-8 w-8" aria-hidden="true" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.name}</h3>
                <p className="text-base text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Features;
