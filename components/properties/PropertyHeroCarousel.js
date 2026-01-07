import { useRef } from 'react';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { projects } from '@/data/projects';
import PropertyCard from '@/components/properties/PropertyCard';

const PropertyHeroCarousel = () => {
  const scrollRef = useRef(null);

  const handleScroll = (direction) => {
    const container = scrollRef.current;
    if (!container) return;

    const amount = container.clientWidth * 0.85;
    const left = direction === 'left' ? -amount : amount;

    container.scrollBy({ left, behavior: 'smooth' });
  };

  if (!projects || projects.length === 0) {
    return null;
  }

  return (
    <div className="relative w-full">
      <div className="mx-auto max-w-6xl">
        <div className="mb-4 flex items-center justify-between px-1 md:px-0">
          <h2 className="text-xs font-semibold uppercase tracking-wide text-gray-500">
            Projects
          </h2>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => handleScroll('left')}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-600 shadow-sm transition hover:border-blue-500 hover:text-blue-600"
              aria-label="Scroll projects left"
            >
              <FiChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => handleScroll('right')}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-600 shadow-sm transition hover:border-blue-500 hover:text-blue-600"
              aria-label="Scroll projects right"
            >
              <FiChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
        <div
          ref={scrollRef}
          className="flex gap-4 overflow-x-auto pb-3 scroll-smooth snap-x snap-mandatory"
        >
          {projects.map((project) => (
            <div key={project.slug} className="snap-start">
              <PropertyCard project={project} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PropertyHeroCarousel;
