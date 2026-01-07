import { motion } from 'framer-motion';

const PageBanner = ({ title, subtitle, imageUrl }) => {
  return (
    <div className="relative bg-gray-800">
      <div className="absolute inset-0">
        <img className="w-full h-full object-cover" src={imageUrl} alt={title} />
        <div className="absolute inset-0 bg-gray-800 mix-blend-multiply" aria-hidden="true"></div>
      </div>
      <div className="relative max-w-7xl mx-auto py-24 px-4 sm:py-32 sm:px-6 lg:px-8">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl"
        >
          {title}
        </motion.h1>
        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-6 text-base md:text-lg text-indigo-100 max-w-3xl"
          >
            {subtitle}
          </motion.p>
        )}
      </div>
    </div>
  );
};

export default PageBanner;
