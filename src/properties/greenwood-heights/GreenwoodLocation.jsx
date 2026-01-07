import { motion } from 'framer-motion';

const GreenwoodLocation = ({ location }) => {
  const mapUrl = 'https://www.google.com/maps?ll=17.520822,78.543084&z=16&t=m&hl=en&gl=IN&mapclient=embed&cid=4523331297689636997';
  const embedUrl = `${mapUrl}&output=embed`;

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
          <h2 className="text-4xl font-bold text-charcoal relative inline-block">
            Prime Location
            <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 h-1 w-24 bg-blue-500 rounded-full" />
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-1 bg-white p-8 rounded-xl shadow-lg"
          >
            <h3 className="text-2xl font-bold text-charcoal mb-6">Strategically Positioned for Connectivity</h3>
            <p className="text-base text-dark-gray leading-relaxed mb-8">
              {location?.description}
            </p>
            <div className="space-y-4">
              {location?.pointers?.map((pointer, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-10 w-10 rounded-full bg-blue-50 text-blue-500">
                      <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                      </svg>
                    </div>
                  </div>
                  <p className="text-base text-dark-gray leading-relaxed">{pointer}</p>
                </div>
              ))}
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
              title="Greenwood Heights Location"
              src={embedUrl}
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
  );
};

export default GreenwoodLocation;
