import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiChevronLeft, FiChevronRight, FiGift, FiHome, FiStar, FiTrendingUp, FiAward, FiHeart } from 'react-icons/fi';

const offers = [
  {
    icon: FiGift,
    title: 'Cashback Offers',
    description: 'Avail assured cashback benefits across select projects and significantly lower your effective property cost.',
  },
  {
    icon: FiHome,
    title: 'Free Interiors & Furnishing',
    description: 'Select homes come with professionally designed interiors, furniture, and premium fittings at no extra cost.',
  },
  {
    icon: FiStar,
    title: 'Premium Add-ons',
    description: 'Enjoy curated lifestyle upgrades and premium add-ons designed to elevate everyday living.',
  },
  {
    icon: FiTrendingUp,
    title: 'Early Buyer Benefits',
    description: 'Early buyers receive preferential pricing, flexible payment plans, and launch-phase privileges.',
  },
  {
    icon: FiAward,
    title: 'Special Savings',
    description: 'Benefit from exclusive savings such as free amenities, registration support, and GST benefits.',
  },
  {
    icon: FiHeart,
    title: 'Loyalty Rewards',
    description: 'Existing customers get exclusive access to loyalty rewards, referral bonuses, and pre-launch events.',
  },
];

const cardVariants = {
  enter: (direction) => ({
    x: direction > 0 ? 1000 : -1000,
    opacity: 0,
  }),
  center: {
    zIndex: 1,
    x: 0,
    opacity: 1,
  },
  exit: (direction) => ({
    zIndex: 0,
    x: direction < 0 ? 1000 : -1000,
    opacity: 0,
  }),
};

const ExclusiveOffers = () => {
  const [[page, direction], setPage] = useState([0, 0]);

  const paginate = (newDirection) => {
    setPage([page + newDirection, newDirection]);
  };

  const startIndex = (page % Math.ceil(offers.length / 2)) * 2;
  const currentOffers = offers.slice(startIndex, startIndex + 2);

  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900">Exclusive Offers</h2>
        <p className="mt-4 text-sm md:text-base text-gray-600">Discover limited-time benefits crafted to maximize your real estate investment.</p>

        <div className="mt-16 relative flex items-center justify-center">
          <button
            onClick={() => paginate(-1)}
            className="absolute -left-4 md:-left-12 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full bg-white shadow-md hover:bg-gray-100 transition"
          >
            <FiChevronLeft className="h-6 w-6 text-gray-600" />
          </button>

          <div className="w-full overflow-hidden relative h-64">
            <AnimatePresence initial={false} custom={direction}>
              <motion.div
                key={page}
                custom={direction}
                variants={cardVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ x: { type: 'spring', stiffness: 300, damping: 30 }, opacity: { duration: 0.2 } }}
                className="absolute w-full h-full grid grid-cols-1 md:grid-cols-2 gap-8"
              >
                {currentOffers.map((offer) => (
                  <div key={offer.title} className="bg-white p-8 rounded-2xl shadow-lg flex flex-col items-center text-center">
                    <div className="relative w-20 h-20 flex items-center justify-center">
                      <div className="absolute inset-0 bg-blue-100 rounded-full opacity-50 transform scale-75" />
                      <div className="relative flex items-center justify-center h-16 w-16 rounded-full bg-blue-50 text-blue-500">
                        <offer.icon className="h-8 w-8" />
                      </div>
                    </div>
                    <h3 className="mt-6 text-xl font-bold text-gray-900">{offer.title}</h3>
                    <p className="mt-2 text-base text-gray-600">{offer.description}</p>
                  </div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>

          <button
            onClick={() => paginate(1)}
            className="absolute -right-4 md:-right-12 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full bg-white shadow-md hover:bg-gray-100 transition"
          >
            <FiChevronRight className="h-6 w-6 text-gray-600" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default ExclusiveOffers;
