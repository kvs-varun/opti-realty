import { AnimatePresence, motion } from 'framer-motion';
import { useMemo, useState, useEffect, useCallback, memo } from 'react';
import Image from 'next/image';
import GreenwoodHero from './GreenwoodHero';
import GreenwoodIntro from './GreenwoodIntro';
import GreenwoodOverview from './GreenwoodOverview';
import GreenwoodHighlights from './GreenwoodHighlights';
import GreenwoodAmenities from './GreenwoodAmenities';
import GreenwoodMasterPlan from './GreenwoodMasterPlan';
import GreenwoodFloorPlans from './GreenwoodFloorPlans';
import GreenwoodGallery from './GreenwoodGallery';
import GreenwoodConstruction from './GreenwoodConstruction';
import GreenwoodClubhouse from './GreenwoodClubhouse';
import GreenwoodNeighbourhood from './GreenwoodNeighbourhood';
import GreenwoodLocation from './GreenwoodLocation';
import GreenwoodSection from './GreenwoodSection';
import GreenwoodSpecifications from './GreenwoodSpecifications';

const SECTION_NAV = [
  { id: 'about', label: 'About Project' },
  { id: 'highlights', label: 'Key Highlights' },
  { id: 'amenities', label: 'Amenities' },
  { id: 'master-plan', label: 'Master Plan' },
  { id: 'floor-plans', label: 'Floor Plans' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'construction', label: 'Construction' },
  { id: 'clubhouse', label: 'Clubhouse' },
  { id: 'neighbourhood', label: 'Neighbourhood' },
  { id: 'location', label: 'Location Map' },
];

const GreenwoodPage = ({ data }) => {
    const [masterPlanOpen, setMasterPlanOpen] = useState(false);
  const [headerHeight, setHeaderHeight] = useState(88);
  const [amenitiesIndex, setAmenitiesIndex] = useState(0);
  const [otherAmenitiesIndex, setOtherAmenitiesIndex] = useState(0);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const headerEl = document.querySelector('header');
    if (!headerEl) return;

    const measure = () => {
      if (headerEl) setHeaderHeight(headerEl.getBoundingClientRect().height);
    };
    measure();
    window.addEventListener('resize', measure);

    const initialHeaderTop = headerEl.style.top || '0px';
    headerEl.style.transition = 'top 0.4s ease-in-out';
    headerEl.style.top = '-120px';

    const handleScroll = () => {
      if (window.scrollY > window.innerHeight * 0.8) {
        headerEl.style.top = '0px';
      } else {
        headerEl.style.top = '-120px';
      }
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('resize', measure);
      window.removeEventListener('scroll', handleScroll);
      headerEl.style.top = initialHeaderTop;
      headerEl.style.transition = '';
    };
  }, []);

  const galleryImages = useMemo(() => data?.gallery?.images || [], [data?.gallery?.images]);

  const handleNavClick = (id) => {
    if (typeof window === 'undefined') return;
    const element = document.getElementById(id);
    if (!element) return;
        const offset = headerHeight;
    const top = element.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  };

  // Expanded image state
  const [expandedImage, setExpandedImage] = useState(null);

  const handleImageExpand = useCallback((src, label = '') => {
    setExpandedImage({ src, label });
  }, []);

  const handleCloseExpanded = useCallback(() => {
    setExpandedImage(null);
  }, []);

  // Keyboard handler for closing modals and focus management
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        if (expandedImage) handleCloseExpanded();
        if (masterPlanOpen) setMasterPlanOpen(false);
      }
    };
    
    // Prevent body scroll when modals are open
    if (expandedImage || masterPlanOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleEscape);
    } else {
      document.body.style.overflow = '';
    }
    
    return () => {
      window.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = '';
    };
  }, [expandedImage, masterPlanOpen, handleCloseExpanded]);

  // Carousel navigation and constants
  const amenitiesList = [
    { icon: '🏛️', label: 'CLUB HOUSE' },
    { icon: '🎉', label: 'BANQUET HALL' },
    { icon: '🎮', label: 'RECREATION ROOM' },
    { icon: '☕', label: 'CAFETERIA' },
    { icon: '👶', label: 'CRECHE' },
    { icon: '📚', label: 'LIBRARY' },
    { icon: '🏥', label: 'FIRST-AID ROOM' },
    { icon: '💪', label: 'GYM' },
    { icon: '🧘', label: 'YOGA ROOM' },
    { icon: '🏊', label: 'SWIMMING POOL' },
    { icon: '🏢', label: 'SOCIETY OFFICE' },
    { icon: '🎠', label: "CHILDREN'S PARK" },
    { icon: '🌳', label: 'LANDSCAPED GARDENS' },
    { icon: '🛗', label: 'AUTOMATIC LIFTS' },
  ];

  const otherAmenitiesList = [
    { icon: '🔌', label: 'POWER BACKUP FOR ALL LIGHTS & FANS UPTO 1 KVA PER FLAT' },
    { icon: '🛣️', label: 'CEMENT CONCRETE ROADS AND STREET LIGHTING' },
    { icon: '📹', label: 'WIFI SECURITY CAMERA FOR EACH FLAT' },
    { icon: '🛡️', label: '24 HRS SECURITY WITH CC CAMERAS' },
    { icon: '🚗', label: 'VEHICLE ACCESS CONTROL WITH SMART CARDS' },
    { icon: '💧', label: 'LARGE RAINWATER HARVESTING SUMP' },
  ];

  const itemsPerView = 4;
  const amenitiesMaxIndex = Math.max(0, amenitiesList.length - itemsPerView);
  const otherAmenitiesMaxIndex = Math.max(0, otherAmenitiesList.length - itemsPerView);

  // Navigation functions for amenities
  const handleAmenitiesPrev = useCallback(() => {
    setAmenitiesIndex((prev) => (prev <= 0 ? amenitiesMaxIndex : prev - 1));
  }, [amenitiesMaxIndex]);

  const handleAmenitiesNext = useCallback(() => {
    setAmenitiesIndex((prev) => (prev >= amenitiesMaxIndex ? 0 : prev + 1));
  }, [amenitiesMaxIndex]);

  // Navigation functions for other amenities
  const handleOtherAmenitiesPrev = useCallback(() => {
    setOtherAmenitiesIndex((prev) => (prev <= 0 ? otherAmenitiesMaxIndex : prev - 1));
  }, [otherAmenitiesMaxIndex]);

  const handleOtherAmenitiesNext = useCallback(() => {
    setOtherAmenitiesIndex((prev) => (prev >= otherAmenitiesMaxIndex ? 0 : prev + 1));
  }, [otherAmenitiesMaxIndex]);

  // Auto-slide for amenities carousel
  useEffect(() => {
    const interval = setInterval(() => {
      setAmenitiesIndex((prev) => (prev >= amenitiesMaxIndex ? 0 : prev + 1));
    }, 3000); // Change slide every 3 seconds

    return () => clearInterval(interval);
  }, [amenitiesMaxIndex]);

  // Auto-slide for other amenities carousel
  useEffect(() => {
    const interval = setInterval(() => {
      setOtherAmenitiesIndex((prev) => (prev >= otherAmenitiesMaxIndex ? 0 : prev + 1));
    }, 3000); // Change slide every 3 seconds

    return () => clearInterval(interval);
  }, [otherAmenitiesMaxIndex]);

  return (
    <div className="min-h-screen" style={{ 
      background: 'linear-gradient(135deg, #faf8f5 0%, #f7f5f2 50%, #f5f3f0 100%)',
      backgroundColor: '#f7f5f2'
    }}>
      <GreenwoodHero hero={data.hero} />
      <GreenwoodOverview overview={data.overview} price={data.price} cashback={data.cashback} onImageExpand={handleImageExpand} />
      <GreenwoodHighlights highlights={data.highlights} />

      {/* ABOUT PROJECT SECTION - Between Key Highlights and Images */}
      <section className="relative w-full bg-transparent py-12 md:py-16">
        <div className="mx-auto max-w-4xl px-6 sm:px-8 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.25, 0.1, 0.25, 1] } }}
            viewport={{ once: true, amount: 0.3 }}
            className="text-center"
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-gray-900 font-serif mb-12 md:mb-14 lg:mb-16">
              About Project
            </h2>
            <p className="text-sm md:text-base leading-relaxed text-gray-600">
              Greenwood Heights by Modi Properties is a premium gated community in Kowkur–Yapra, offering well-designed 2 & 3 BHK vastu-compliant homes with top-class amenities including a 9,400 sq.ft. clubhouse, swimming pool and landscaped open spaces. With GHMC-approved plans, freehold ownership, 24/7 security and excellent connectivity to schools, hospitals and Genome Valley, it provides a safe, modern and future-ready lifestyle. A perfect choice for families and investors seeking comfort, convenience and long-term value.
            </p>
          </motion.div>
        </div>
      </section>

      {/* FULL WIDTH IMAGE SECTION - Properly padded with gaps */}
      <section className="relative w-full bg-transparent py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1, transition: { duration: 0.7, ease: [0.25, 0.1, 0.25, 1] } }}
            viewport={{ once: true, amount: 0.3 }}
            className="relative w-full overflow-hidden rounded-2xl shadow-lg group cursor-pointer"
            onClick={() => handleImageExpand('/images/Greenwood Heights/Greenwood_homepage.jpeg', 'Greenwood Heights')}
          >
            <Image
              src="/images/Greenwood Heights/Greenwood_homepage.jpeg"
              alt="Greenwood Heights lifestyle and amenities"
              width={1920}
              height={350}
              className="w-full h-[350px] object-cover transition-transform duration-700 group-hover:scale-105"
              priority
            />
          </motion.div>
        </div>
      </section>

      {/* LIFESTYLE IMAGERY: THREE IMAGES with proper spacing */}
      <section className="relative w-full bg-transparent py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
            {[
              { src: '/images/Greenwood Heights/Greenwood_hall.jpg', alt: 'Lifestyle 1' },
              { src: '/images/Greenwood Heights/Greenwood_aminities 6.jpg', alt: 'Lifestyle 2' },
              { src: '/images/Greenwood Heights/Greenwood_Hall 2.jpg', alt: 'Lifestyle 3' },
            ].map((img, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1], delay: idx * 0.15 } }}
                viewport={{ once: true, amount: 0.2 }}
                whileHover={{ scale: 1.03, transition: { duration: 0.3 } }}
                className="relative overflow-hidden rounded-2xl shadow-lg w-full group cursor-pointer"
                onClick={() => handleImageExpand(img.src, img.alt)}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  width={800}
                  height={280}
                  className="w-full h-[280px] object-cover transition-transform duration-700 group-hover:scale-110"
                  loading={idx === 0 ? 'eager' : 'lazy'}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CLUBHOUSE SECTION - Single large image with centered heading */}
      <GreenwoodClubhouse clubhouse={data.clubhouse} onImageExpand={handleImageExpand} />

      {/* CLUBHOUSE AMENITIES - 6 square tiles */}
      <GreenwoodSection
        id="clubhouse-amenities"
        eyebrow=""
        title="CLUBHOUSE AMENITIES"
        subtitle=""
        background="bg-transparent"
      >
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-6xl mx-auto">
          {[
            '/images/Greenwood Heights/Greenwood_Aminities.jpg',
            '/images/Greenwood Heights/Greenwood_Aminities 2.jpg',
            '/images/Greenwood Heights/Greenwood_Aminities 3.jpg',
            '/images/Greenwood Heights/Greenwood_Aminities 4.jpg',
            '/images/Greenwood Heights/Greenwood_Aminities 5.jpg',
            '/images/Greenwood Heights/Greenwood_Aminities 6.jpg',
          ].map((src, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1], delay: idx * 0.12 } }}
              viewport={{ once: true, amount: 0.2 }}
              whileHover={{ scale: 1.05, y: -5, transition: { duration: 0.3 } }}
              className="relative overflow-hidden rounded-xl aspect-square group cursor-pointer border border-slate-200 shadow-sm hover:shadow-lg transition-all duration-300"
              onClick={() => handleImageExpand(src, `Amenity ${idx + 1}`)}
            >
              <Image
                src={src}
                alt={`Clubhouse amenity ${idx + 1} at Greenwood Heights`}
                width={600}
                height={600}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                loading={idx < 3 ? 'eager' : 'lazy'}
              />
            </motion.div>
          ))}
        </div>
      </GreenwoodSection>

      {/* AMENITIES - Auto-sliding carousel with navigation */}
      <GreenwoodSection
        id="amenities"
        eyebrow=""
        title="AMENITIES"
        subtitle=""
        background="bg-transparent"
      >
        <div className="relative flex justify-center overflow-hidden">
          <div className="w-full max-w-7xl mx-auto relative">
            {/* Left Arrow */}
            <motion.button
              onClick={handleAmenitiesPrev}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-12 h-12 md:w-14 md:h-14 rounded-full bg-white/90 backdrop-blur-sm shadow-lg border border-slate-200 flex items-center justify-center hover:bg-white transition-all duration-300 group -translate-x-4 md:-translate-x-6"
              aria-label="Previous amenities"
            >
              <motion.svg
                className="w-6 h-6 md:w-7 md:h-7 text-slate-700 group-hover:text-slate-900"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                whileHover={{ x: -2 }}
                transition={{ duration: 0.2 }}
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
              </motion.svg>
            </motion.button>

            {/* Right Arrow */}
            <motion.button
              onClick={handleAmenitiesNext}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-12 h-12 md:w-14 md:h-14 rounded-full bg-white/90 backdrop-blur-sm shadow-lg border border-slate-200 flex items-center justify-center hover:bg-white transition-all duration-300 group translate-x-4 md:translate-x-6"
              aria-label="Next amenities"
            >
              <motion.svg
                className="w-6 h-6 md:w-7 md:h-7 text-slate-700 group-hover:text-slate-900"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                whileHover={{ x: 2 }}
                transition={{ duration: 0.2 }}
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
              </motion.svg>
            </motion.button>

            <div className="relative overflow-hidden px-12 md:px-16">
              <motion.div
                className="flex pb-4"
                animate={{
                  x: `-${amenitiesIndex * 25}%`
                }}
                transition={{
                  duration: 0.6,
                  ease: [0.25, 0.1, 0.25, 1]
                }}
              >
                {amenitiesList.map((item, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, scale: 0.8, y: 20 }}
                    whileInView={{ opacity: 1, scale: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1], delay: idx * 0.08 } }}
                    viewport={{ once: true, amount: 0.3 }}
                    whileHover={{ scale: 1.1, y: -5, transition: { duration: 0.3 } }}
                    className="flex-shrink-0 flex flex-col items-center gap-3 group cursor-pointer px-3"
                    style={{ width: '25%', minWidth: '25%' }}
                  >
                    <motion.div
                      whileHover={{ rotate: 360, transition: { duration: 0.6 } }}
                      className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 border-2 border-blue-700 flex items-center justify-center text-3xl shadow-lg hover:shadow-xl transition-all duration-300 hover:border-blue-800 hover:from-blue-600 hover:to-blue-700"
                    >
                      {item.icon}
                    </motion.div>
                    <p className="text-xs text-slate-600 text-center uppercase tracking-wide max-w-[120px]">{item.label}</p>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </div>
        </div>
      </GreenwoodSection>

      {/* OTHER AMENITIES - Auto-sliding carousel with navigation */}
      <GreenwoodSection
        id="other-amenities"
        eyebrow=""
        title="OTHER AMENITIES"
        subtitle=""
        background="bg-transparent"
      >
        <div className="relative flex justify-center overflow-hidden">
          <div className="w-full max-w-7xl mx-auto relative">
            {/* Left Arrow */}
            <motion.button
              onClick={handleOtherAmenitiesPrev}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-12 h-12 md:w-14 md:h-14 rounded-full bg-white/90 backdrop-blur-sm shadow-lg border border-slate-200 flex items-center justify-center hover:bg-white transition-all duration-300 group -translate-x-4 md:-translate-x-6"
              aria-label="Previous other amenities"
            >
              <motion.svg
                className="w-6 h-6 md:w-7 md:h-7 text-slate-700 group-hover:text-slate-900"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                whileHover={{ x: -2 }}
                transition={{ duration: 0.2 }}
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
              </motion.svg>
            </motion.button>

            {/* Right Arrow */}
            <motion.button
              onClick={handleOtherAmenitiesNext}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-12 h-12 md:w-14 md:h-14 rounded-full bg-white/90 backdrop-blur-sm shadow-lg border border-slate-200 flex items-center justify-center hover:bg-white transition-all duration-300 group translate-x-4 md:translate-x-6"
              aria-label="Next other amenities"
            >
              <motion.svg
                className="w-6 h-6 md:w-7 md:h-7 text-slate-700 group-hover:text-slate-900"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                whileHover={{ x: 2 }}
                transition={{ duration: 0.2 }}
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
              </motion.svg>
            </motion.button>

            <div className="relative overflow-hidden px-12 md:px-16">
              <motion.div
                className="flex pb-4"
                animate={{
                  x: `-${otherAmenitiesIndex * 25}%`
                }}
                transition={{
                  duration: 0.6,
                  ease: [0.25, 0.1, 0.25, 1]
                }}
              >
                {otherAmenitiesList.map((item, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, scale: 0.8, y: 20 }}
                    whileInView={{ opacity: 1, scale: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1], delay: idx * 0.1 } }}
                    viewport={{ once: true, amount: 0.3 }}
                    whileHover={{ scale: 1.1, y: -5, transition: { duration: 0.3 } }}
                    className="flex-shrink-0 flex flex-col items-center gap-3 group cursor-pointer px-3"
                    style={{ width: '25%', minWidth: '25%' }}
                  >
                    <motion.div
                      whileHover={{ rotate: 360, transition: { duration: 0.6 } }}
                      className="w-20 h-20 rounded-full bg-gradient-to-br from-emerald-500 to-emerald-600 border-2 border-emerald-700 flex items-center justify-center text-3xl shadow-lg hover:shadow-xl transition-all duration-300 hover:border-emerald-800 hover:from-emerald-600 hover:to-emerald-700"
                    >
                      {item.icon}
                    </motion.div>
                    <p className="text-xs text-slate-600 text-center uppercase tracking-wide max-w-[140px] leading-tight">{item.label}</p>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </div>
        </div>
      </GreenwoodSection>

      {/* MASTER PLAN - Two images side by side */}
      <GreenwoodMasterPlan masterPlan={data.masterPlan} onExpand={() => setMasterPlanOpen(true)} />

      {/* FLOOR PLANS - Grid of multiple images */}
      <GreenwoodFloorPlans floorPlans={data.floorPlans} onImageExpand={handleImageExpand} />

      {/* PROJECT GALLERY */}
      <GreenwoodGallery gallery={{ images: galleryImages }} />

      {/* SPECIFICATIONS - Accordion layout */}
      <GreenwoodSpecifications specifications={data.specifications} />

      {/* LOCATION - Dropdown list on one side, map on the other */}
      <GreenwoodLocation location={data.location} neighbourhood={data.neighbourhood} />

      {/* Shared Expanded Image Modal */}
      <AnimatePresence>
        {expandedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { duration: 0.3, ease: 'easeOut' } }}
            exit={{ opacity: 0, transition: { duration: 0.2, ease: 'easeIn' } }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-sm"
            onClick={handleCloseExpanded}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1, transition: { duration: 0.4, ease: [0.25, 0.1, 0.25, 1] } }}
              exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.3, ease: [0.4, 0, 0.2, 1] } }}
              className="relative w-full h-full max-w-[95vw] max-h-[95vh] flex flex-col items-center justify-center p-8"
              onClick={(e) => e.stopPropagation()}
            >
              {expandedImage.label && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0, transition: { delay: 0.3 } }}
                  className="mb-6 text-center"
                >
                  <h3 className="text-2xl font-bold text-white uppercase tracking-wider drop-shadow-lg">
                    {expandedImage.label}
                  </h3>
                </motion.div>
              )}
              <div className="relative w-full h-full flex items-center justify-center bg-white/5 rounded-2xl overflow-hidden shadow-2xl">
                {/* Close Button - Top Right of Image */}
                <motion.button
                  type="button"
                  onClick={handleCloseExpanded}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1, transition: { delay: 0.2 } }}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="absolute right-4 top-4 z-20 flex items-center justify-center w-10 h-10 rounded-full bg-white shadow-lg hover:bg-gray-100 transition-all duration-200 group"
                  aria-label="Close"
                >
                  <svg className="w-5 h-5 text-gray-800 group-hover:text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </motion.button>
                <Image
                  src={expandedImage.src}
                  alt={expandedImage.label || 'Expanded image'}
                  width={2400}
                  height={1800}
                  className="max-w-full max-h-[80vh] w-auto h-auto object-contain"
                  priority
                  unoptimized
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {masterPlanOpen && (
          <motion.div
            key="masterplan-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { duration: 0.3, ease: 'easeOut' } }}
            exit={{ opacity: 0, transition: { duration: 0.2, ease: 'easeIn' } }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-sm"
            onClick={() => setMasterPlanOpen(false)}
          >
            {/* Image Container - Full Viewport */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1, transition: { duration: 0.4, ease: [0.25, 0.1, 0.25, 1] } }}
              exit={{ opacity: 0, scale: 0.98, transition: { duration: 0.3, ease: [0.4, 0, 0.2, 1] } }}
              className="relative w-full h-full flex items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button - Top Right of Image */}
              <motion.button
                type="button"
                onClick={() => setMasterPlanOpen(false)}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1, transition: { delay: 0.2 } }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="absolute right-4 top-4 z-20 flex items-center justify-center w-10 h-10 rounded-full bg-white shadow-lg hover:bg-gray-100 transition-all duration-200 group"
                aria-label="Close"
              >
                <svg className="w-5 h-5 text-gray-800 group-hover:text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </motion.button>
              
              {/* Image - Full Viewport Edge to Edge */}
              <Image
                src={data.masterPlan?.image || '/images/Greenwood Heights/GWH_Layout Plan.jpg'}
                alt="Greenwood Heights master plan - full view"
                width={2400}
                height={1800}
                className="w-full h-full object-contain"
                style={{ maxWidth: '100vw', maxHeight: '100vh' }}
                priority
                unoptimized
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// Memoize the component to prevent unnecessary re-renders
export default memo(GreenwoodPage);
