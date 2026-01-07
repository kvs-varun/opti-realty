import { AnimatePresence, motion } from 'framer-motion';
import Image from 'next/image';
import { useMemo, useState, useEffect, useRef, useCallback } from 'react';
import GreenwoodSection from './GreenwoodSection';

const GreenwoodGallery = ({ gallery }) => {
  const images = useMemo(() => gallery?.images || [], [gallery?.images]);
  const [activeIndex, setActiveIndex] = useState(null);
  const [scrollIndex, setScrollIndex] = useState(0);
  const [loadedImages, setLoadedImages] = useState(new Set());
  const scrollContainerRef = useRef(null);
  const autoScrollIntervalRef = useRef(null);

  // Preload all images
  useEffect(() => {
    const preloadImages = images.map((src) => {
      return new Promise((resolve, reject) => {
        const img = new window.Image();
        img.onload = () => {
          setLoadedImages((prev) => new Set([...prev, src]));
          resolve(src);
        };
        img.onerror = reject;
        img.src = src;
      });
    });

    Promise.all(preloadImages).catch((error) => {
      console.warn('Some images failed to preload:', error);
    });
  }, [images]);

  useEffect(() => {
    // Auto-scroll functionality
    if (images.length > 3) {
      autoScrollIntervalRef.current = setInterval(() => {
        setScrollIndex((prev) => {
          const maxScroll = Math.max(0, images.length - 3);
          return prev >= maxScroll ? 0 : prev + 1;
        });
      }, 3000); // Auto-scroll every 3 seconds
    }

    return () => {
      if (autoScrollIntervalRef.current) {
        clearInterval(autoScrollIntervalRef.current);
      }
    };
  }, [images.length]);

  useEffect(() => {
    // Scroll to the current index with smooth transition
    if (scrollContainerRef.current) {
      const container = scrollContainerRef.current;
      const firstChild = container.children[0];
      if (firstChild) {
        const containerWidth = container.offsetWidth;
        // Account for gap-6 (24px) on mobile, gap-8 (32px) on desktop
        const gap = window.innerWidth >= 768 ? 32 : 24;
        const cardWidth = (containerWidth - (2 * gap)) / 3;
        const scrollPosition = scrollIndex * (cardWidth + gap);
        
        // Use smooth scroll with CSS transition
        container.scrollTo({
          left: scrollPosition,
          behavior: 'smooth',
        });
      }
    }
  }, [scrollIndex]);

  const resetAutoScroll = useCallback(() => {
    if (autoScrollIntervalRef.current) {
      clearInterval(autoScrollIntervalRef.current);
    }
    autoScrollIntervalRef.current = setInterval(() => {
      setScrollIndex((p) => {
        const maxScroll = Math.max(0, images.length - 3);
        return p >= maxScroll ? 0 : p + 1;
      });
    }, 3000);
  }, [images.length]);

  const handlePrev = useCallback(() => {
    setScrollIndex((prev) => Math.max(0, prev - 1));
    resetAutoScroll();
  }, [resetAutoScroll]);

  const handleNext = useCallback(() => {
    const maxScroll = Math.max(0, images.length - 3);
    setScrollIndex((prev) => (prev >= maxScroll ? 0 : prev + 1));
    resetAutoScroll();
  }, [images.length, resetAutoScroll]);

  if (!images.length) return null;

  return (
    <GreenwoodSection
      id="gallery"
      eyebrow=""
      title="PROJECT GALLERY"
      subtitle=""
      background="bg-transparent"
    >
      <div className="relative max-w-7xl mx-auto px-12 md:px-16">
        {/* Navigation Buttons - Outside the image container */}
        <motion.button
          type="button"
          onClick={handlePrev}
          whileHover={{ scale: 1.15, x: -2 }}
          whileTap={{ scale: 0.95 }}
          className="absolute left-0 top-1/2 -translate-y-1/2 z-20 bg-white rounded-full p-3 shadow-lg hover:shadow-xl transition-all duration-300 border border-slate-200 hover:bg-blue-50"
          aria-label="Previous images"
        >
          <svg className="w-6 h-6 text-slate-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </motion.button>
        <motion.button
          type="button"
          onClick={handleNext}
          whileHover={{ scale: 1.15, x: 2 }}
          whileTap={{ scale: 0.95 }}
          className="absolute right-0 top-1/2 -translate-y-1/2 z-20 bg-white rounded-full p-3 shadow-lg hover:shadow-xl transition-all duration-300 border border-slate-200 hover:bg-blue-50"
          aria-label="Next images"
        >
          <svg className="w-6 h-6 text-slate-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </motion.button>

        {/* Gallery Container - Only 3 images visible, no scrollbar */}
        <div className="overflow-hidden relative w-full">
          <div
            ref={scrollContainerRef}
            className="flex gap-6 md:gap-8 scroll-smooth"
            style={{ 
              width: '100%', 
              overflow: 'hidden',
              display: 'flex',
              scrollBehavior: 'smooth',
            }}
          >
            {images.map((src, index) => {
              // Calculate width to show exactly 3 images with proper gap
              const cardWidth = `calc((100% - 4rem) / 3)`;
              const isLoaded = loadedImages.has(src);
              return (
                <motion.button
                  key={`${src}-${index}`}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-label={`View gallery image ${index + 1}`}
                  initial={{ opacity: 0, x: 50, rotateY: -15 }}
                  whileInView={{ 
                    opacity: 1, 
                    x: 0, 
                    rotateY: 0,
                    transition: { 
                      duration: 0.8, 
                      ease: [0.34, 1.56, 0.64, 1],
                      delay: index * 0.15 
                    } 
                  }}
                  viewport={{ once: true }}
                  whileHover={{ 
                    scale: 1.05, 
                    y: -10,
                    rotateY: 5,
                    transition: { duration: 0.4, ease: 'easeOut' } 
                  }}
                  className="group relative overflow-hidden rounded-2xl bg-white shadow-sm hover:shadow-2xl transition-all duration-500 flex-shrink-0"
                  style={{ 
                    width: cardWidth,
                    minWidth: cardWidth,
                    maxWidth: cardWidth,
                    flexBasis: cardWidth,
                    transformStyle: 'preserve-3d',
                    perspective: '1000px',
                    borderRadius: '1rem'
                  }}
                >
                  {isLoaded ? (
                    <Image
                      src={src}
                      alt="Green Wood Heights gallery"
                      width={600}
                      height={400}
                      className="h-56 w-full object-cover transition-transform duration-700 group-hover:scale-115"
                      style={{ borderRadius: '1rem' }}
                      loading="eager"
                      priority={index < 3}
                    />
                  ) : (
                    <div className="h-56 w-full bg-gray-200 animate-pulse flex items-center justify-center">
                      <div className="text-gray-400 text-sm">Loading...</div>
                    </div>
                  )}
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {activeIndex != null && (
          <motion.div
            key="gallery-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { duration: 0.3, ease: 'easeOut' } }}
            exit={{ opacity: 0, transition: { duration: 0.2, ease: 'easeIn' } }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-sm"
            onClick={() => setActiveIndex(null)}
            onKeyDown={(e) => {
              if (e.key === 'Escape') setActiveIndex(null);
            }}
            role="dialog"
            aria-modal="true"
            aria-label="Gallery image viewer"
          >
            {/* Image Container */}
            <motion.div
              key={images[activeIndex]}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1, transition: { duration: 0.4, ease: [0.25, 0.1, 0.25, 1] } }}
              exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.3, ease: [0.4, 0, 0.2, 1] } }}
              className="relative w-full h-full max-w-[95vw] max-h-[95vh] flex flex-col items-center justify-center p-8"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Image with Close Button */}
              <div className="relative w-full h-full flex items-center justify-center bg-white/5 rounded-2xl overflow-hidden shadow-2xl">
                {/* Close Button - Top Right of Image */}
                <motion.button
                  type="button"
                  onClick={() => setActiveIndex(null)}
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
                  src={images[activeIndex]}
                  alt="Green Wood Heights gallery detail"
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
    </GreenwoodSection>
  );
};

export default GreenwoodGallery;
