import Head from 'next/head';
import PageBanner from '@/components/PageBanner';
import { motion } from 'framer-motion';

const projects = [
  {
    name: 'Opti Grandeur',
    location: 'Hyderabad',
    price: 'Starting from ₹80L',
    cashback: '50%',
    highlights: ['Gated Community', 'EV Charging', 'Clubhouse', 'Gym'],
    imageUrl: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80',
  },
  {
    name: 'Opti Meadows',
    location: 'Medchal',
    price: 'Starting from ₹60L',
    cashback: '50%',
    highlights: ['24/7 Security', 'Landscaped Gardens', 'Swimming Pool', 'Solar Power'],
    imageUrl: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80',
  },
  {
    name: 'Opti Zenith',
    location: 'Bachupally',
    price: 'Starting from ₹70L',
    cashback: '50%',
    highlights: ['Smart Home Automation', 'Rooftop Lounge', 'Kids Play Area', 'Gym'],
    imageUrl: 'https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80',
  },
];

const containerVariants = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

const Projects = () => {
  return (
    <>
      <Head>
        <title>Our Projects | Opti Realty</title>
        <meta name="description" content="Explore premier real estate projects by Opti Realty in Hyderabad. High-growth properties with our unique 50% cashback and guaranteed rental returns." />
        <meta name="keywords" content="opti realty projects, hyderabad projects, real estate hyderabad, new projects hyderabad, property investment hyderabad" />
      </Head>
      <div>
      <PageBanner
        title="Our Projects"
        subtitle="Explore our premier real estate projects designed for modern living and exceptional returns."
        imageUrl="https://images.unsplash.com/photo-1558036117-15d82a90b9b1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80"
      />

      {/* Projects Grid */}
      <div className="py-24 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-extrabold text-gray-900">Current & Upcoming Projects</h2>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-600">Invest in high-growth properties in prime locations with guaranteed returns.</p>
          </div>
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            {projects.map((project) => (
              <motion.div
                key={project.name}
                variants={cardVariants}
                whileHover={{ scale: 1.03, y: -5, boxShadow: '0px 10px 25px rgba(0,0,0,0.1)' }}
                transition={{ type: 'spring', stiffness: 300, damping: 15 }}
                className="bg-white rounded-xl shadow-lg overflow-hidden flex flex-col h-full"
              >
                <img src={project.imageUrl} alt={project.name} className="w-full h-56 object-cover" />
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{project.name}</h3>
                  <p className="text-gray-500 text-sm mb-3">{project.location}</p>
                  <p className="text-xl font-bold text-blue-600 mb-4">{project.price}</p>
                  <div className="mb-4">
                    <span className="inline-block bg-blue-100 text-blue-800 text-sm font-semibold px-3 py-1 rounded-full">
                      {project.cashback} Cashback
                    </span>
                  </div>
                  <ul className="text-gray-600 space-y-2 mb-6">
                    {project.highlights.map(highlight => <li key={highlight} className="flex items-center"><svg className="w-4 h-4 mr-2 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>{highlight}</li>)}
                  </ul>
                  <div className="mt-auto flex space-x-3">
                    <a href="#" className="w-full text-center bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-full transition duration-300">Get Brochure</a>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Cashback Model Illustration */}
      <div className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-extrabold text-gray-900">How Our Model Works</h2>
            <p className="mt-4 max-w-3xl mx-auto text-lg text-gray-600">A simplified breakdown of how you can own a ₹50L property for just 10% of its value, with cashback and rental income covering the rest.</p>
          </div>
          <div className="max-w-4xl mx-auto bg-gray-50 p-10 rounded-2xl shadow-xl flex flex-col md:flex-row items-center">
            <div className="md:w-1/2 p-4">
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Investment Breakdown</h3>
              <p className="text-gray-600 mb-6">For a property valued at <span className="font-bold">₹50 Lakhs</span>, your net cost is only <span className="font-bold text-blue-600">₹5 Lakhs</span> after our unique benefits.</p>
              <div className="space-y-4">
                <div className="flex items-center">
                  <div className="w-3 h-3 rounded-full bg-red-500 mr-3"></div>
                  <div><span className="font-semibold">EMI (9.55%):</span> Your monthly bank loan payment.</div>
                </div>
                <div className="flex items-center">
                  <div className="w-3 h-3 rounded-full bg-green-500 mr-3"></div>
                  <div><span className="font-semibold">Cashback (50%):</span> Covers half of your property's cost.</div>
                </div>
                <div className="flex items-center">
                  <div className="w-3 h-3 rounded-full bg-yellow-500 mr-3"></div>
                  <div><span className="font-semibold">Rental Income (40%):</span> Adds a significant return, further reducing your cost.</div>
                </div>
                <div className="flex items-center mt-4 pt-4 border-t">
                  <div className="w-3 h-3 rounded-full bg-blue-600 mr-3"></div>
                  <div><span className="font-semibold">Net Cost (10%):</span> Your final, effective ownership cost.</div>
                </div>
              </div>
            </div>
            <div className="md:w-1/2 p-4 flex justify-center">
              {/* Placeholder for a chart or illustration */}
              <div className="relative w-64 h-64">
                <div className="absolute inset-0 rounded-full bg-gray-200"></div>
                <div style={{ clipPath: 'polygon(50% 0%, 100% 0%, 100% 100%, 50% 100%)' }} className="absolute inset-0 rounded-full bg-green-400 transform -rotate-18"></div>
                <div style={{ clipPath: 'polygon(50% 0%, 100% 0%, 100% 100%, 50% 100%)' }} className="absolute inset-0 rounded-full bg-yellow-400 transform rotate-[126deg]"></div>
                <div className="absolute inset-4 rounded-full bg-gray-50 flex items-center justify-center text-center">
                  <div className="text-gray-800">
                    <div className="font-extrabold text-3xl text-blue-600">10%</div>
                    <div className="font-semibold">Net Cost</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    </>
  );
};

export default Projects;
