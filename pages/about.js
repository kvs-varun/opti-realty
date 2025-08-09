import Head from 'next/head';
import PageBanner from '@/components/PageBanner';
import { motion } from 'framer-motion';
import { FiXCircle, FiCheckCircle } from 'react-icons/fi';
import Team from './team';

const About = () => {
  return (
    <>
      <Head>
        <title>About Opti Realty | Our Mission & Innovative Real Estate Model</title>
        <meta name="description" content="Learn about Opti Realty's mission to solve real estate unaffordability with our unique cashback and rental return model. Discover how we compare to traditional firms and REITs." />
        <meta name="keywords" content="about opti realty, real estate innovation, property investment model, real estate transparency, investor-friendly real estate" />
      </Head>
      <div>
      <PageBanner
        title="About Opti Realty"
        subtitle="Disrupting traditional real estate with an innovative, transparent, and investor-friendly model."
        imageUrl="https://images.unsplash.com/photo-1582407947304-fd86f028f716?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1296&q=80"
      />

      {/* The Problem Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h2 className="text-4xl font-extrabold text-gray-900 mb-6">The Problem We Solve</h2>
            <p className="text-lg text-gray-600 mb-12">
              The traditional real estate market is broken. High costs, lack of transparency, and weak buyer protection have created significant barriers for aspiring homeowners and investors. We're here to change that.
            </p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.1 }} className="p-8 bg-gray-50 rounded-xl shadow-lg">
              <h3 className="text-xl font-bold text-gray-800 mb-3">Real Estate Unaffordability</h3>
              <p className="text-gray-600">Skyrocketing property prices make it nearly impossible for the average person to own a home.</p>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.2 }} className="p-8 bg-gray-50 rounded-xl shadow-lg">
              <h3 className="text-xl font-bold text-gray-800 mb-3">Lack of ROI Transparency</h3>
              <p className="text-gray-600">Traditional developers often hide the true return on investment, leaving buyers in the dark.</p>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.3 }} className="p-8 bg-gray-50 rounded-xl shadow-lg">
              <h3 className="text-xl font-bold text-gray-800 mb-3">Weak Buyer Protection</h3>
              <p className="text-gray-600">Outdated legal structures and a lack of accountability put buyers at a significant disadvantage.</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Competitor Landscape Section */}
      <section className="py-24 bg-gray-100">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h2 className="text-4xl font-extrabold text-gray-900 mb-6">The Opti Realty Advantage</h2>
            <p className="text-lg text-gray-600 mb-12">
              See how our innovative model stacks up against traditional real estate options. We provide unmatched value and security.
            </p>
          </motion.div>
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.2 }} className="overflow-x-auto">
            <table className="min-w-full bg-white shadow-md rounded-lg">
              <thead className="bg-blue-600 text-white">
                <tr>
                  <th className="py-4 px-6 text-left font-semibold">Feature</th>
                  <th className="py-4 px-6 text-center font-semibold">Traditional Firms</th>
                  <th className="py-4 px-6 text-center font-semibold">REITs/Fractionals</th>
                  <th className="py-4 px-6 text-center font-semibold">Builder Schemes</th>
                  <th className="py-4 px-6 text-center font-semibold bg-blue-700">Opti Realty</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="py-4 px-6 font-medium">Cashback/Rental</td>
                  <td className="py-4 px-6 text-center">None<FiXCircle className="mx-auto text-red-500"/></td>
                  <td className="py-4 px-6 text-center">Partial(5-8%)</td>
                  <td className="py-4 px-6 text-center">None<FiXCircle className="mx-auto text-red-500"/></td>
                  <td className="py-4 px-6 text-center font-bold text-blue-600">50% Cashback + 40% Rental<FiCheckCircle className="mx-auto text-green-500"/></td>
                </tr>
                <tr className="border-b bg-gray-50">
                  <td className="py-4 px-6 font-medium">Entry Cost</td>
                  <td className="py-4 px-6 text-center">High(70-100%)<FiXCircle className="mx-auto text-red-500"/></td>
                  <td className="py-4 px-6 text-center">Moderate(10-30%)</td>
                  <td className="py-4 px-6 text-center">High<FiXCircle className="mx-auto text-red-500"/></td>
                  <td className="py-4 px-6 text-center font-bold text-blue-600">10%<FiCheckCircle className="mx-auto text-green-500"/></td>
                </tr>
                <tr className="border-b">
                  <td className="py-4 px-6 font-medium">Legal Protection</td>
                  <td className="py-4 px-6 text-center">Weak<FiXCircle className="mx-auto text-red-500"/></td>
                  <td className="py-4 px-6 text-center">Partial</td>
                  <td className="py-4 px-6 text-center">informal<FiXCircle className="mx-auto text-red-500"/></td>
                  <td className="py-4 px-6 text-center font-bold text-blue-600">Full Legal Protection<FiCheckCircle className="mx-auto text-green-500"/></td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="py-4 px-6 font-medium">Risk Mitigation</td>
                  <td className="py-4 px-6 text-center">None<FiXCircle className="mx-auto text-red-500"/></td>
                  <td className="py-4 px-6 text-center">Limited</td>
                  <td className="py-4 px-6 text-center">None<FiXCircle className="mx-auto text-red-500"/></td>
                  <td className="py-4 px-6 text-center font-bold text-blue-600">Registered Agreement<FiCheckCircle className="mx-auto text-green-500"/></td>
                </tr>
                <tr className="border-b">
                  <td className="py-4 px-6 font-medium">Revenue Share</td>
                  <td className="py-4 px-6 text-center">100% Developer<FiXCircle className="mx-auto text-red-500"/></td>
                  <td className="py-4 px-6 text-center">Shared,Unclear</td>
                  <td className="py-4 px-6 text-center">Skewed to Builder</td>
                  <td className="py-4 px-6 text-center font-bold text-blue-600">Balanced Model<FiCheckCircle className="mx-auto text-green-500"/></td>
                </tr>
                <tr className="border-b">
                  <td className="py-4 px-6 font-medium">Liquidity</td>
                  <td className="py-4 px-6 text-center">Low<FiXCircle className="mx-auto text-red-500"/></td>
                  <td className="py-4 px-6 text-center">Moderate</td>
                  <td className="py-4 px-6 text-center">Illiquid<FiXCircle className="mx-auto text-red-500"/></td>
                  <td className="py-4 px-6 text-center font-bold text-blue-600">Defined Exit Strategy<FiCheckCircle className="mx-auto text-green-500"/></td>
                </tr>
                <tr className="border-b">
                  <td className="py-4 px-6 font-medium">Scalability</td>
                  <td className="py-4 px-6 text-center">Local<FiXCircle className="mx-auto text-red-500"/></td>
                  <td className="py-4 px-6 text-center">Limited <FiXCircle className="mx-auto text-red-500"/></td>
                  <td className="py-4 px-6 text-center">Fragmented<FiXCircle className="mx-auto text-red-500"/></td>
                  <td className="py-4 px-6 text-center font-bold text-blue-600">Plug-and-Play Model<FiCheckCircle className="mx-auto text-green-500"/></td>
                </tr>
              </tbody>
            </table>
          </motion.div>
        </div>
      </section>
      <Team />
    </div>
    </>
  );
};

export default About;
