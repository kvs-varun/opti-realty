import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { projects } from '@/data/projects';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.3,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: 'easeInOut',
    },
  },
};

const SLIDE_INTERVAL = 5000;

const Hero = () => {
  const slides = (projects && projects.length ? projects : []).map((project) => ({
    key: project.slug,
    slug: project.slug,
    name: project.name,
    location: project.location,
    price: project.price,
    imageUrl: project.imageUrl,
  }));

  const fallbackSlides = [
    {
      key: 'fallback',
      slug: '',
      name: 'Opti Realty',
      location: '',
      price: '',
      imageUrl: '/images/dummy images/r1.png',
    },
  ];

  const effectiveSlides = slides.length ? slides : fallbackSlides;

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (!effectiveSlides.length) return undefined;

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % effectiveSlides.length);
    }, SLIDE_INTERVAL);

    return () => clearInterval(timer);
  }, [effectiveSlides.length]);

  const goTo = (direction) => {
    if (!effectiveSlides.length) return;
    setCurrentIndex((prev) => {
      if (direction === 'prev') {
        return prev === 0 ? effectiveSlides.length - 1 : prev - 1;
      }
      return prev === effectiveSlides.length - 1 ? 0 : prev + 1;
    });
  };

  const activeSlide = effectiveSlides[currentIndex] || effectiveSlides[0];

  const activeHref =
    activeSlide && activeSlide.slug ? `/project/${activeSlide.slug}` : '/projects';

  return (
    <section
      className="relative w-full min-h-[600px] overflow-hidden bg-black text-white group"
      style={{ fontFamily: 'Montserrat, Inter, sans-serif' }}
    >
      {/* Background property slider */}
      <Link href={activeHref} passHref legacyBehavior>
        <a className="absolute inset-0 block cursor-pointer" aria-label={`View project: ${activeSlide.name}`}>
          {effectiveSlides.map((slide, index) => (
            <div
              key={slide.key || index}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                index === currentIndex ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <img
                src={slide.imageUrl || '/images/dummy images/r1.png'}
                alt={slide.name || 'Property visual'}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/30" />
            </div>
          ))}
        </a>
      </Link>

      {/* Slider Controls */}
      <button
        type="button"
        onClick={(e) => { e.stopPropagation(); e.preventDefault(); goTo('prev'); }}
        className="absolute left-4 top-1/2 z-20 -translate-y-1/2 rounded-full bg-black/40 p-2 text-white backdrop-blur-sm transition-opacity duration-300 hover:bg-black/60 md:opacity-0 group-hover:opacity-100"
        aria-label="Previous project"
      >
        <FiChevronLeft className="h-6 w-6" />
      </button>
      <button
        type="button"
        onClick={(e) => { e.stopPropagation(); e.preventDefault(); goTo('next'); }}
        className="absolute right-4 top-1/2 z-20 -translate-y-1/2 rounded-full bg-black/40 p-2 text-white backdrop-blur-sm transition-opacity duration-300 hover:bg-black/60 md:opacity-0 group-hover:opacity-100"
        aria-label="Next project"
      >
        <FiChevronRight className="h-6 w-6" />
      </button>
    </section>
  );
};

export default Hero;
