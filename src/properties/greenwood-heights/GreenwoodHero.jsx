import { useEffect, useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';

const AUTO_ADVANCE_MS = 6000;
const HEADER_HEIGHT = 88;

const slideVariants = {
  initial: { opacity: 0, scale: 1.04 },
  animate: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] },
  },
  exit: { opacity: 0, scale: 0.98, transition: { duration: 0.6, ease: [0.4, 0, 0.2, 1] } },
};

const textContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.8,
      ease: [0.25, 0.1, 0.25, 1],
      staggerChildren: 0.12,
      delayChildren: 0.25,
    },
  },
};

const textItemVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.25, 0.1, 0.25, 1] } },
};

const GreenwoodHero = ({ hero }) => {
    const images = useMemo(() => (hero?.images?.length ? hero.images : ['/images/dummy images/hero-image.png']), [hero?.images]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [headerHeight, setHeaderHeight] = useState(HEADER_HEIGHT);
  const touchStartRef = useRef(null);
  const timerRef = useRef(null);

  
  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const measure = () => {
      const headerEl = document.querySelector('header');
      if (!headerEl) return;
      const rect = headerEl.getBoundingClientRect();
      if (rect.height) setHeaderHeight(rect.height);
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);


  const goTo = (direction) => {
    setActiveIndex((prev) => {
      if (direction === 'prev') {
        return prev === 0 ? images.length - 1 : prev - 1;
      }
      return prev === images.length - 1 ? 0 : prev + 1;
    });
  };

  useEffect(() => {
    if (!images.length) return undefined;
    timerRef.current = setInterval(() => goTo('next'), AUTO_ADVANCE_MS);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [images.length]);

  const stopAutoplay = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  const handlePointerDown = (event) => {
    stopAutoplay();
    const clientX = event.touches ? event.touches[0].clientX : event.clientX;
    touchStartRef.current = clientX;
  };

  const handlePointerUp = (event) => {
    if (touchStartRef.current == null) return;
    const clientX = event.changedTouches ? event.changedTouches[0].clientX : event.clientX;
    const delta = clientX - touchStartRef.current;
    if (Math.abs(delta) > 32) {
      if (delta > 0) {
        goTo('prev');
      } else {
        goTo('next');
      }
    }
    touchStartRef.current = null;
  };

  const activeImage = images[activeIndex];
  const objectPosition = hero?.imageFocus || 'center';

  return (
        <section
      className="relative isolate h-[100vh] w-full overflow-hidden bg-[#0f1729] text-white group"
      style={{ minHeight: '698px' }}
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(33,64,125,0.55),_transparent_62%)]" />
      <div
        className="absolute inset-0"
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onTouchStart={handlePointerDown}
        onTouchEnd={handlePointerUp}
      >
        <AnimatePresence initial={false} mode="wait">
          <motion.div key={activeImage} variants={slideVariants} initial="initial" animate="animate" exit="exit" className="absolute inset-0">
            <Image
              src={activeImage}
              alt={hero?.title || 'Green Wood Heights visual'}
              fill
              sizes="100vw"
              className="object-cover"
              style={{ objectPosition }}
            />
            <div className="absolute inset-0 bg-gradient-to-l from-[#050b16]/80 via-[#050b16]/10 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-[#060d1b]/70" />
          </motion.div>
        </AnimatePresence>
      </div>


      {images.length > 1 && (
        <>
          <button
            type="button"
            onClick={() => goTo('prev')}
            className="absolute left-4 top-1/2 z-20 -translate-y-1/2 rounded-full bg-black/40 p-2 text-white backdrop-blur-sm transition-opacity duration-300 hover:bg-black/60 md:opacity-0 group-hover:opacity-100"
            aria-label="Previous visual"
          >
            <FiChevronLeft className="h-6 w-6" />
          </button>
          <button
            type="button"
            onClick={() => goTo('next')}
            className="absolute right-4 top-1/2 z-20 -translate-y-1/2 rounded-full bg-black/40 p-2 text-white backdrop-blur-sm transition-opacity duration-300 hover:bg-black/60 md:opacity-0 group-hover:opacity-100"
            aria-label="Next visual"
          >
            <FiChevronRight className="h-6 w-6" />
          </button>
        </>
      )}
    </section>
  );
};

export default GreenwoodHero;
