import Link from 'next/link';
import { FiPhone, FiMail } from 'react-icons/fi';

const variants = {
  primary: 'bg-blue-600 text-white hover:bg-blue-700',
  secondary: 'bg-white text-blue-600 border border-blue-100 hover:bg-blue-50',
  outline: 'border border-white/40 bg-white/10 text-white hover:bg-white/20',
  ghost: 'bg-white text-blue-900 hover:bg-blue-50',
};

const MobileActionBar = ({ actions }) => (
  <div className="fixed inset-x-0 bottom-0 z-40 flex items-center gap-3 border-t border-blue-100 bg-white/95 px-4 py-3 shadow-[0_-8px_24px_rgba(15,23,42,0.12)] md:hidden">
    {actions?.slice(0, 2).map((action) => (
      <Link key={action.id} href={action.href || '#'} legacyBehavior>
        <a className="flex-1 rounded-full bg-blue-600 py-2 text-center text-sm font-semibold text-white transition hover:bg-blue-700">
          {action.label}
        </a>
      </Link>
    ))}
  </div>
);

const PropertyActionPanel = ({ actionPanel }) => {
  if (!actionPanel) return null;

  const { enquiryNumber, email, actions } = actionPanel;

  return (
    <>
      <div className="pointer-events-none fixed right-6 top-1/3 z-40 hidden w-[240px] flex-col gap-3 md:flex">
        <div className="pointer-events-auto overflow-hidden rounded-3xl bg-white/95 shadow-xl backdrop-blur">
          <div className="border-b border-blue-50 px-5 py-4">
            <div className="text-xs font-semibold uppercase tracking-[0.24em] text-blue-400">
              Enquire Now
            </div>
            {enquiryNumber && (
              <a
                href={`tel:${enquiryNumber.replace(/[^0-9+]/g, '')}`}
                className="mt-3 flex items-center gap-2 text-sm font-medium text-blue-900 hover:text-blue-700"
              >
                <FiPhone className="h-4 w-4" />
                {enquiryNumber}
              </a>
            )}
            {email && (
              <a
                href={`mailto:${email}`}
                className="mt-2 flex items-center gap-2 text-xs text-blue-600 hover:text-blue-500"
              >
                <FiMail className="h-3.5 w-3.5" />
                {email}
              </a>
            )}
          </div>
          <div className="grid gap-2 px-5 py-4">
            {actions?.map((action) => (
              <Link key={action.id} href={action.href || '#'} legacyBehavior>
                <a
                  className={`inline-flex items-center justify-center rounded-full px-4 py-2 text-sm font-semibold transition ${
                    variants[action.variant] || variants.secondary
                  }`}
                >
                  {action.label}
                </a>
              </Link>
            ))}
          </div>
        </div>
      </div>

      <MobileActionBar actions={actions} />
    </>
  );
};

export default PropertyActionPanel;
