import Link from 'next/link';

const PropertyCard = ({ project }) => {
  if (!project) return null;

  const href = `/project/${project.slug}`;

  return (
    <Link href={href} passHref legacyBehavior>
      <a className="group relative block w-72 sm:w-80 lg:w-96 flex-shrink-0 overflow-hidden rounded-3xl bg-white shadow-lg transition-transform duration-300 hover:-translate-y-1 hover:shadow-2xl">
        <div className="relative h-56">
          <img
            src={project.imageUrl || '/images/hero-image.png'}
            alt={project.name}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
          <div className="absolute inset-x-5 bottom-5">
            {project.location && (
              <div className="text-xs font-medium uppercase tracking-wide text-blue-100">
                {project.location}
              </div>
            )}
            <div className="mt-1 text-lg font-semibold text-white">{project.name}</div>
            {project.price && (
              <div className="mt-1 text-sm font-medium text-blue-100">{project.price}</div>
            )}
          </div>
        </div>
      </a>
    </Link>
  );
};

export default PropertyCard;
