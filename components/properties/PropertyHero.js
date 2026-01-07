import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';

const AUTO_ADVANCE_MS = 6000;

const slideVariants = {
  enter: { opacity: 0, scale: 1.05 },
  center: { opacity: 1, scale: 1, transition: { duration: 0.8, ease: 'easeOut' } },
  exit: { opacity: 0, scale: 0.98, transition: { duration: 0.5, ease: 'easeIn' } },
};

const PropertyHero = ({ hero }) => {
  const images = useMemo(() => {
    if (!hero || !hero.images || !hero.images.length) {
      return ['/images/hero-image.png'];
    }
    return hero.images;
  }, [hero]);

  const [activeIndex, setActiveIndex] = useState(0);
  const touchStart = useRef(null);
  const autoplayRef = useRef(null);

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

    autoplayRef.current = setInterval(() => goTo('next'), AUTO_ADVANCE_MS);
    return () => {
      if (autoplayRef.current) clearInterval(autoplayRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [images.length]);

  const handlePointerDown = (event) => {
    const clientX = event.touches ? event.touches[0].clientX : event.clientX;
    touchStart.current = clientX;
    if (autoplayRef.current) {
      clearInterval(autoplayRef.current);
      autoplayRef.current = null;
    }
  };

  const handlePointerUp = (event) => {
    if (touchStart.current == null) return;
    const clientX = event.changedTouches ? event.changedTouches[0].clientX : event.clientX;
    const delta = clientX - touchStart.current;
    const threshold = 40;
    if (delta > threshold) {
      goTo('prev');
    } else if (delta < -threshold) {
      goTo('next');
    }
    touchStart.current = null;
  };

  const activeImage = images[activeIndex];

  return (
    <section className="relative isolate min-h-[560px] w-full overflow-hidden bg-[#0f1729] text-white">
      <div
        className="absolute inset-0"
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onTouchStart={handlePointerDown}
        onTouchEnd={handlePointerUp}
      >
        <AnimatePresence initial={false}>
          <motion.div
            key={activeImage}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            className="absolute inset-0"
          >
            <img
              src={activeImage}
              alt={hero?.title || 'Property visual'}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0f1729]/85 via-[#0f1729]/60 to-transparent" />
          </motion.div>
        </AnimatePresence>
      </div>


      {images.length > 1 && (
        <div className="pointer-events-none absolute inset-x-0 bottom-8 flex items-center justify-between px-4">
          <button
            type="button"
            onClick={() => goTo('prev')}
            className="pointer-events-auto inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur transition hover:bg-white/25"
            aria-label="Previous image"
          >
            <FiChevronLeft className="h-5 w-5" />
          </button>
          <div className="pointer-events-auto flex items-center gap-1.5">
            {images.map((img, index) => (
              <button
                key={img}
                type="button"
                onClick={() => setActiveIndex(index)}
                className={`h-1.5 rounded-full transition-all ${
                  index === activeIndex ? 'w-8 bg-white' : 'w-4 bg-white/40'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => goTo('next')}
            className="pointer-events-auto inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur transition hover:bg-white/25"
            aria-label="Next image"
          >
            <FiChevronRight className="h-5 w-5" />
          </button>
        </div>
      )}
    </section>
  );
};

export default PropertyHero;
