import Head from 'next/head';
import PageBanner from '@/components/PageBanner';
import { motion } from 'framer-motion';
import { FiFileText, FiShield, FiCheckSquare, FiDownload, FiAward } from 'react-icons/fi';

const legalPillars = [
  {
    icon: FiCheckSquare,
    title: 'RERA Registered Agreements',
    description: 'Every investment is secured through RERA-registered sale agreements, providing you with the highest level of legal protection and transparency in your property ownership.',
  },
  {
    icon: FiShield,
    title: 'Pre-Approved Legal Structure',
    description: 'Our innovative cashback and rental income model is built on a pre-approved, robust legal framework, vetted by top legal experts to ensure compliance and security.',
  },
  {
    icon: FiAward,
    title: 'Defined Exit Strategy',
    description: 'Your investment includes a clearly defined 10-year exit strategy, giving you a predictable timeline for returns and asset liquidation, secured through legal clauses.',
  },
];

const downloadableDocs = [
  {
    title: 'Sample Sale Agreement',
    description: 'Review a sample of our RERA-compliant sale agreement to understand the terms and conditions.',
    link: '/documents/sample-sale-agreement.pdf',
  },
  {
    title: 'Project Brochure: Hyderabad',
    description: 'Download the detailed brochure for our flagship project in Hyderabad.',
    link: '/documents/project-brochure-hyderabad.pdf',
  },
  {
    title: 'Investment Model Whitepaper',
    description: 'A comprehensive document detailing the financial and legal structure of our investment model.',
    link: '/documents/investment-model-whitepaper.pdf',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      when: "beforeChildren",
      staggerChildren: 0.2,
      delayChildren: 0.1,
    },
  },
};

const pillarItemVariants = {
  hidden: { opacity: 0, scale: 0.8, y: 30 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { 
      type: "spring",
      stiffness: 100,
      damping: 15,
      duration: 0.6 
    },
  },
  hover: {
    y: -5,
    boxShadow: '0px 12px 25px rgba(0,0,0,0.1)',
    transition: { duration: 0.2 }
  }
};

const docItemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.1,
      duration: 0.5,
      ease: [0.16, 1, 0.3, 1]
    },
  }),
  hover: {
    y: -2,
    boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
    transition: { duration: 0.2 }
  }
};

const Legal = () => {
  return (
    <>
      <Head>
        <title>Legal & Compliance | Opti Realty</title>
        <meta name="description" content="Learn about Opti Realty's robust legal framework, RERA registered agreements, and transparent compliance. Download key legal documents and understand our commitment to investor security." />
        <meta name="keywords" content="rera registered, real estate legal, property compliance, investment security, sale agreement, opti realty legal" />
      </Head>
      <div>
      <PageBanner
        title="Legal & Compliance"
        subtitle="Your investment is protected by a robust legal framework built on transparency and trust."
        imageUrl="https://images.unsplash.com/photo-1590102426319-c72115b5c823?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80"
      />

      {/* Key Legal Pillars Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-extrabold text-gray-900">Our Key Legal Pillars</h2>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-600">We have built our foundation on three pillars of legal security to ensure your peace of mind.</p>
          </div>
          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-10"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            {legalPillars.map((pillar, index) => (
              <motion.div
                key={pillar.title}
                variants={pillarItemVariants}
                whileHover={{ y: -5, boxShadow: '0px 12px 25px rgba(0,0,0,0.1)' }}
                className="bg-gray-50 p-8 rounded-xl shadow-lg text-center h-full flex flex-col"
              >
                <div className="flex items-center justify-center h-16 w-16 rounded-full bg-blue-100 text-blue-600 mx-auto mb-6">
                  <pillar.icon className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{pillar.title}</h3>
                <p className="text-base text-gray-600 flex-grow">{pillar.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
      
      {/* Legal Disclosure & Disclaimer Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-6">
          {/* Top Banner */}
          <div className="mb-10 text-center">
            <h2 className="text-4xl font-extrabold text-gray-900 font-sans mb-2" style={{ fontFamily: 'Inter, Lato, DM Sans, sans-serif' }}>
              Legal Information
            </h2>
            <p className="text-lg text-gray-900 font-medium" style={{ fontFamily: 'Inter, Lato, DM Sans, sans-serif' }}>
              Your Trust. Our Commitment.
            </p>
          </div>
          <div className="max-w-4xl mx-auto p-8 bg-white rounded-2xl border border-gray-200 shadow-lg">
            <h3 className="text-2xl font-bold text-gray-900 mb-4 font-sans" style={{ fontFamily: 'Inter, Lato, DM Sans, sans-serif' }}>
              Website Disclosure & Disclaimer
            </h3>
            <p className="text-gray-800 text-sm mb-6">
              Last Updated: July 1, 2025
            </p>
            <p className="text-gray-800 text-base mb-6">
              Welcome to Opti Realty. We strive to provide valuable information and facilitate real estate schemes. Please read this disclosure carefully before using our website or engaging with our services. Your use of this website constitutes your acceptance of these terms.
            </p>
            {/* Numbered List */}
            <ol className="list-decimal pl-6 space-y-4 text-gray-800">
              <li>
                <span className="font-semibold">Nature of Services (Opti-Realty as Scheme Facilitator):</span> Opti-Realty operates as a scheme facilitator for real estate properties. We aim to connect clients with potential opportunities and streamline related processes.
              </li>
              <li>
                <span className="font-semibold">Client Due Diligence and Property Verification:</span> Clients are solely responsible for conducting their own comprehensive due diligence regarding any property or scheme presented on this website or facilitated by Opti-Realty. This includes, but is not limited to, verifying all legalities, titles, encumbrances, approvals, structural integrity, and financial aspects of the property with competent and independent legal counsel, chartered accountants, architects, engineers, and other qualified experts.
              </li>
              <li>
                <span className="font-semibold">Accuracy of Information:</span> While Opti-Realty makes reasonable efforts to ensure the accuracy and completeness of the information provided on this website, including property listings, descriptions, images, and other content, we do not guarantee or warrant the absolute accuracy, completeness, reliability, or timeliness of any information. All information is provided "as is" and is subject to change without prior notice. Property details, including dimensions, features, and pricing, are indicative and should be independently verified by the client.
              </li>
              <li>
                <span className="font-semibold">No Responsibility for Third-Party Actions or Liabilities:</span> Opti-Realty acts purely as a facilitator. Opti-Realty holds no claim or responsibility for any liability arising from or related to any property, scheme, transaction, or the actions of any third party involved, including but not limited to sellers, developers, brokers, or legal/financial advisors. Any dispute or claim regarding a property or transaction must be directly addressed with the respective third party.
              </li>
              <li>
                <span className="font-semibold">Mutual Agreement for Schemes:</span> Each scheme offered or facilitated by Opti-Realty is individually negotiated and requires the mutual agreement between Opti-Realty and the specific client. No third party holds any rights against Opti-Realty in connection with these agreements.
              </li>
              <li>
                <span className="font-semibold">External Links:</span> This website may contain links to third-party websites for your convenience. Opti-Realty does not endorse, control, or take responsibility for the content, accuracy, or privacy practices of these external sites. You access them at your own risk.
              </li>
              <li>
                <span className="font-semibold">No Financial or Legal Advice:</span> The information on this website is for general informational purposes only and does not constitute financial, investment, legal, or professional advice. You should consult with qualified professionals for advice tailored to your specific situation.
              </li>
              <li>
                <span className="font-semibold">Intellectual Property:</span> All content on this website, including text, graphics, logos, images, and software, is the property of Opti-Realty or its content suppliers and is protected by intellectual property laws. Unauthorized use or reproduction is prohibited.
              </li>
              <li>
                <span className="font-semibold">Changes to this Disclosure:</span> Opti-Realty reserves the right to modify or update this disclosure at any time without prior notice. Your continued use of the website after any such changes constitutes your acceptance of the new terms.
              </li>
              <li>
                <span className="font-semibold">Governing Law and Jurisdiction:</span> This disclosure and your use of this website shall be governed by and construed in accordance with the laws of India, specifically the state of Telangana. Any disputes arising hereunder shall be subject to the exclusive jurisdiction of the courts in Hyderabad, Telangana.
              </li>
            </ol>
            <p className="text-gray-800 text-base mt-8">
              By using Opti-Realty.com, you acknowledge that you have read, understood, and agree to be bound by this Disclosure and Disclaimer.
            </p>
          </div>
        </div>
      </section>
      {/* Downloadable Documents Section */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-extrabold text-gray-900">Legal & Information Center</h2>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-600">Access key documents to understand our commitment to transparency.</p>
          </div>
          <div className="max-w-4xl mx-auto">
            <motion.div
              className="space-y-6"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
            >
              {downloadableDocs.map((doc, index) => (
                <motion.div
                  key={doc.title}
                  custom={index}
                  variants={docItemVariants}
                  initial="hidden"
                  whileInView="visible"
                  whileHover="hover"
                  viewport={{ once: true, margin: "-50px" }}
                  className="bg-white p-6 rounded-lg shadow-md flex items-center justify-between hover:shadow-lg transition-shadow duration-300"
                >
                  <div className="flex items-center">
                    <motion.div 
                      className="p-2 bg-blue-50 rounded-lg mr-5"
                      whileHover={{ rotate: 5, scale: 1.1 }}
                      transition={{ type: 'spring', stiffness: 300 }}
                    >
                      <FiFileText className="h-6 w-6 text-blue-500" />
                    </motion.div>
                    <div>
                      <h3 className="text-lg font-bold text-gray-800">{doc.title}</h3>
                      <p className="text-gray-600 text-sm">{doc.description}</p>
                    </div>
                  </div>
                  <motion.a
                    href={doc.link}
                    download
                    whileHover={{ 
                      scale: 1.05, 
                      backgroundColor: '#1d4ed8',
                      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)'
                    }}
                    whileTap={{ scale: 0.98 }}
                    className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg transition-all duration-300"
                  >
                    <FiDownload className="h-4 w-4 mr-2" />
                    <span>Download</span>
                  </motion.a>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>
    </div>
    </>
  );
};

export default Legal;
