import Head from 'next/head';
import PageBanner from '@/components/PageBanner';
import { motion } from 'framer-motion';
import { FiGift, FiTrendingUp, FiShield, FiCheckSquare, FiLogOut, FiPieChart, FiLayers, FiBriefcase } from 'react-icons/fi';
import CountUp from 'react-countup';

const services = [
  {
    name: 'Cashback Property Investment',
    description: 'Our core offering—own property with a cashback guarantee, drastically reducing your initial investment.',
    icon: FiGift,
    value: 50,
    suffix: '%',
  },
  {
    name: 'Monthly Rental Payouts',
    description: 'Enjoy consistent passive income with guaranteed monthly rental payouts from pre-rented properties.',
    icon: FiTrendingUp,
    value: 40,
    suffix: '%',
  },
  {
    name: 'Legal Compliance & RERA Registration',
    description: 'We handle all legal complexities, ensuring every project is RERA registered and fully compliant.',
    icon: FiShield,
  },
  {
    name: 'Pre-approved Bank Loans',
    description: 'Benefit from our strong partnerships with leading banks for hassle-free, pre-approved property loans.',
    icon: FiCheckSquare,
  },
  {
    name: 'Defined Exit Options',
    description: 'A clear 10-year exit strategy provides you with flexibility and ensures the long-term profitability of your investment.',
    icon: FiLogOut,
  },
];

const businessModelFeatures = [
    {
        name: 'Multiple Revenue Sources',
        description: 'Our model diversifies revenue through property management, rental income, and strategic asset appreciation.',
        icon: FiPieChart,
    },
    {
        name: 'Plug-and-Play Scalable Model',
        description: 'A replicable and scalable investment framework that can be applied across various markets and property types.',
        icon: FiLayers,
    },
    {
        name: 'Built-in Legal Safety Nets',
        description: 'Every investment is protected by a robust legal structure, ensuring your assets are secure from market volatility.',
        icon: FiBriefcase,
    },
];

const containerVariants = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

const Products = () => {
  return (
    <>
      <Head>
        <title>Products & Services | Opti Realty</title>
        <meta name="description" content="Discover Opti Realty's products and services, including our flagship cashback property investment, guaranteed rental payouts, and secure exit strategies."
        />
        <meta name="keywords" content="cashback property, rental income, real estate services, property investment products, secure real estate investment" />
      </Head>
      <div>
      <PageBanner
        title="Products & Services"
        subtitle="A comprehensive suite of services designed to make real estate investment simple, secure, and highly profitable."
        imageUrl="https://images.unsplash.com/photo-1560518883-ce09059ee41f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80"
      />

      {/* What We Offer Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-extrabold text-gray-900">What We Offer</h2>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-600">Our services are tailored to maximize your returns while minimizing your risks.</p>
          </div>
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            {services.map((service) => (
              <motion.div
                key={service.name}
                variants={itemVariants}
                whileHover={{ y: -5, boxShadow: '0px 10px 20px rgba(0,0,0,0.08)' }}
                className="bg-gray-50 p-8 rounded-xl shadow-lg h-full flex flex-col"
              >
                <div className="flex items-center justify-center h-16 w-16 rounded-full bg-blue-100 text-blue-600 mx-auto mb-6">
                  <service.icon className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 text-center mb-3">{service.name}</h3>
                {service.value && (
                  <div className="text-center text-5xl font-bold text-blue-600 my-4">
                    <CountUp end={service.value} duration={2.5} suffix={service.suffix} enableScrollSpy scrollSpyOnce />
                  </div>
                )}
                <p className="text-base text-gray-600 text-center flex-grow">{service.description}</p>
                <div className="text-center mt-6">
                    <a href="#" className="font-semibold text-blue-600 hover:text-blue-800 transition-colors duration-300"></a>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Business Model Section */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-extrabold text-gray-900">Our Business Model</h2>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-600">A robust and scalable framework designed for sustainable growth and investor security.</p>
          </div>
          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            {businessModelFeatures.map((feature) => (
                 <motion.div
                 key={feature.name}
                 variants={itemVariants}
                 whileHover={{ y: -5, boxShadow: '0px 10px 20px rgba(0,0,0,0.08)' }}
                 className="p-8 bg-white rounded-xl shadow-lg h-full"
               >
                 <div className="flex items-center justify-center h-12 w-12 rounded-full bg-blue-100 text-blue-600 mb-5">
                    <feature.icon className="h-6 w-6" />
                 </div>
                 <h3 className="text-xl font-bold text-gray-800 mb-3">{feature.name}</h3>
                 <p className="text-gray-600">{feature.description}</p>
               </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
    </>
  );
};

export default Products;
