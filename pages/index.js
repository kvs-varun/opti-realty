import Head from 'next/head';
import Hero from '@/components/Hero';
import Features from '@/components/Features';
import { motion } from 'framer-motion';

export default function Home() {
  return (
    <>
      <Head>
        <title>Opti Realty | Real Estate Investment with Cashback & Rental Returns</title>
        <meta name="description" content="Opti Realty introduces a revolutionary real estate model with 50% cashback and 40% rental returns. Own property for just 10% of its value and enjoy guaranteed passive income." />
        <meta name="keywords" content="real estate investment, cashback property, rental returns, passive income, property ownership, opti realty, hyderabad real estate" />
      </Head>
      <div>
      <Hero
        heading="Own More. Pay Less. Profit Always."
        subheading="Real Estate reimagined with Cashback + Rental Earnings. Own property for just 10% of its value."
        cta1="Book a Visit"
        cta1Link="/contact"
        cta2="Explore Projects"
        cta2Link="/projects"
      />
      <Features />

      {/* Feature Slider Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-4xl font-extrabold text-gray-900 mb-4"
          >
            India’s First Real Estate Cashback Model
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg text-gray-600 max-w-3xl mx-auto mb-12"
          >
            We are revolutionizing property ownership with a system designed for maximum returns and minimum risk.
          </motion.p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div
              className="p-8 bg-gray-50 rounded-xl shadow-lg"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Pre-Rented, Guaranteed Returns</h3>
              <p className="text-gray-600">Invest in properties that are already generating income, providing you with immediate and guaranteed rental returns.</p>
            </motion.div>
            <motion.div
              className="p-8 bg-gray-50 rounded-xl shadow-lg"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Real Asset Growth with Passive Income</h3>
              <p className="text-gray-600">Benefit from the dual advantages of capital appreciation on a real asset and a consistent stream of passive income.</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Intro to Company Section */}
      <section className="py-24 bg-gray-100">
        <div className="container mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-4xl font-extrabold text-gray-900 mb-6">Our Vision & Mission</h2>
            <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="text-left">
                <h3 className="text-2xl font-bold text-blue-600 mb-3">Our Vision</h3>
                <p className="text-lg text-gray-700">To unlock the hidden potential of underutilized real estate assets, creating value for both investors and the community.</p>
              </div>
              <div className="text-left">
                <h3 className="text-2xl font-bold text-blue-600 mb-3">Our Mission</h3>
                <p className="text-lg text-gray-700">To empower homeowners with innovative and cost-effective ownership solutions that disrupt traditional real estate models.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
    </>
  );
}
