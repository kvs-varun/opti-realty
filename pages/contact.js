import Head from 'next/head';
import PageBanner from '@/components/PageBanner';
import { motion } from 'framer-motion';
import { FaPhone, FaWhatsapp, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';

const Contact = () => {
  return (
    <>
      <Head>
        <title>Contact Us | Opti Realty</title>
        <meta name="description" content="Get in touch with Opti Realty for inquiries about our unique real estate investment model, to schedule a site visit, or for any other questions. Contact us via phone, WhatsApp, or email." />
        <meta name="keywords" content="contact opti realty, opti realty address, real estate hyderabad, property investment contact, schedule site visit" />
      </Head>
      <div>
        <PageBanner
          title="Contact Us"
          subtitle="Get in touch with us for any inquiries or to schedule a site visit."
          imageUrl="https://images.unsplash.com/photo-1596524430615-b46475ddff6e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80"
        />

        <div className="py-24 bg-gray-50">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-extrabold text-gray-900">Get In Touch</h2>
              <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-600">We're here to help. Contact us for any inquiries or to schedule a site visit.</p>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="lg:col-span-1 bg-white p-8 rounded-xl shadow-lg"
              >
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Contact Details</h3>
                <div className="space-y-6">
                  <div className="flex items-start">
                    <FaPhone className="text-blue-600 mt-1 mr-4 flex-shrink-0" size={20}/>
                    <div>
                      <h4 className="font-semibold text-gray-800">Phone</h4>
                      <p className="text-gray-600">+91 95159 43506</p>
                      <p className="text-gray-600">+91 78934 36702</p>
                      <p className="text-gray-600">+91 81210 60707</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <FaWhatsapp className="text-blue-600 mt-1 mr-4 flex-shrink-0" size={20}/>
                    <div>
                      <h4 className="font-semibold text-gray-800">WhatsApp</h4>
                      <p className="text-gray-600">+91 95159 43506</p>
                      <p className="text-gray-600">+91 78934 36702</p>
                      <p className="text-gray-600">+91 81210 60707</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <FaEnvelope className="text-blue-600 mt-1 mr-4 flex-shrink-0" size={20}/>
                    <div>
                      <h4 className="font-semibold text-gray-800">Email</h4>
                      <p className="text-gray-600">info@optirealty.com</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <FaMapMarkerAlt className="text-blue-600 mt-1 mr-4 flex-shrink-0" size={20}/>
                    <div>
                      <h4 className="font-semibold text-gray-800">Address</h4>
                      <p className="text-gray-600">SY: 11, KRISHE EMERALD, KONDAPUR MAIN ROAD, LAXMI CYBER CITY, WHITEFIELDS, HYDERABAD, 500081</p>
                    </div>
                  </div>
                </div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="lg:col-span-2 h-96 md:h-full rounded-xl shadow-lg overflow-hidden"
              >
                <iframe
                  title="Opti Realty Office Location"
                  src="https://www.google.com/maps?q=SY:+11,+KRISHE+EMERALD,+KONDAPUR+MAIN+ROAD,+LAXMI+CYBER+CITY,+WHITEFIELDS,+HYDERABAD,+500081&hl=en&z=16&output=embed"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Contact;
