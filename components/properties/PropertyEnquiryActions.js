import Link from 'next/link';
import { FiCalendar, FiDownload, FiPhone, FiTag } from 'react-icons/fi';

const PropertyEnquiryActions = () => {
  return (
    <>
      {/* Mobile bottom bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-between gap-3 border-t border-gray-200 bg-white/95 px-4 py-3 text-sm shadow-[0_-4px_12px_rgba(15,23,42,0.18)] md:hidden">
        <div className="flex gap-2">
          <Link href="/contact" legacyBehavior>
            <a className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-3 py-2 font-medium text-white">
              <FiTag className="h-4 w-4" />
              <span>Get Price</span>
            </a>
          </Link>
          <Link href="/contact" legacyBehavior>
            <a className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-2 font-medium text-gray-700 shadow-sm">
              <FiDownload className="h-4 w-4" />
              <span>Brochure</span>
            </a>
          </Link>
        </div>
        <Link href="/contact" legacyBehavior>
          <a className="inline-flex items-center gap-2 rounded-full border border-gray-300 bg-white px-3 py-2 font-medium text-gray-700">
            <FiCalendar className="h-4 w-4" />
            <span>Site Visit</span>
          </a>
        </Link>
      </div>

      {/* Desktop floating actions */}
      <div className="fixed right-4 top-1/3 z-40 hidden flex-col gap-2 md:flex">
        <Link href="/contact" legacyBehavior>
          <a className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-4 py-2 text-xs font-medium text-white shadow-lg">
            <FiTag className="h-4 w-4" />
            <span>Get Price</span>
          </a>
        </Link>
        <Link href="/contact" legacyBehavior>
          <a className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-medium text-gray-800 shadow-lg">
            <FiDownload className="h-4 w-4" />
            <span>Download Brochure</span>
          </a>
        </Link>
        <Link href="/contact" legacyBehavior>
          <a className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-medium text-gray-800 shadow-lg">
            <FiCalendar className="h-4 w-4" />
            <span>Schedule Site Visit</span>
          </a>
        </Link>
        <Link href="/contact" legacyBehavior>
          <a className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-medium text-gray-800 shadow-lg">
            <FiPhone className="h-4 w-4" />
            <span>Contact</span>
          </a>
        </Link>
      </div>
    </>
  );
};

export default PropertyEnquiryActions;
