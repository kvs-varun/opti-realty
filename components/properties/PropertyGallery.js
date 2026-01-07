import { useEffect, useMemo, useState } from 'react';

const FALLBACK_IMAGES = ['/images/r1.png', '/images/r2.png', '/images/r3.png'];

const PropertyGallery = ({ images }) => {
  const galleryImages = useMemo(
    () => (images && images.length ? images : FALLBACK_IMAGES),
    [images],
  );

  const [activeIndex, setActiveIndex] = useState(null);

  useEffect(() => {
    if (activeIndex == null) return undefined;

    const handleKey = (event) => {
      if (event.key === 'Escape') {
        setActiveIndex(null);
      }
      if (event.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev === galleryImages.length - 1 ? 0 : prev + 1));
      }
      if (event.key === 'ArrowLeft') {
        setActiveIndex((prev) => (prev === 0 ? galleryImages.length - 1 : prev - 1));
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeIndex, galleryImages.length]);

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {galleryImages.map((src, index) => (
          <button
            key={`${src}-${index}`}
            type="button"
            onClick={() => setActiveIndex(index)}
            className="group relative overflow-hidden rounded-3xl bg-slate-100 shadow-sm transition focus:outline-none focus:ring-4 focus:ring-blue-200"
          >
            <img
              src={src}
              alt="Green Wood Heights gallery visual"
              className="h-56 w-full object-cover transition duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/10 to-transparent opacity-0 transition group-hover:opacity-100" />
            <span className="absolute bottom-4 right-4 rounded-full bg-white/80 px-3 py-1 text-xs font-semibold text-blue-900 backdrop-blur">
              View
            </span>
          </button>
        ))}
      </div>

      {activeIndex != null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 px-4">
          <button
            type="button"
            onClick={() => setActiveIndex(null)}
            className="absolute right-6 top-6 rounded-full bg-white/15 px-4 py-2 text-xs font-semibold text-white backdrop-blur hover:bg-white/25"
          >
            Close
          </button>
          <div className="max-h-[90vh] w-full max-w-5xl overflow-hidden rounded-3xl shadow-2xl">
            <img
              src={galleryImages[activeIndex]}
              alt="Green Wood Heights gallery detail"
              className="h-full w-full object-contain"
            />
          </div>
        </div>
      )}
    </>
  );
};

export default PropertyGallery;
