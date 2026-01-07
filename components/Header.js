import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/router';
import { FiMenu, FiX } from 'react-icons/fi';

const Header = () => {
  const router = useRouter();
  const [hidden, setHidden] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const isGreenwoodPage = useMemo(() => {
    const path = router.asPath || '';
    return path.startsWith('/project/green-wood-heights');
  }, [router.asPath]);

  useEffect(() => {
    let lastScrollY = typeof window !== 'undefined' ? window.scrollY : 0;
    const handleScroll = () => {
      if (typeof window === 'undefined') return;
      const current = window.scrollY;
      setScrolled(current > 80);
      if (!mobileMenuOpen) {
        if (current > lastScrollY && current > 150) {
          setHidden(true);
        } else {
          setHidden(false);
        }
      }
      lastScrollY = current;
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [mobileMenuOpen]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Products', path: '/products' },
    { name: 'Projects', path: '/projects' },
    { name: 'Legal', path: '/legal' },
    { name: 'Contact', path: '/contact' },
  ];

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const transparentMode = isGreenwoodPage && !scrolled && !mobileMenuOpen;
  const headerClasses = [
    'fixed top-0 z-50 w-full transition-all duration-300',
    transparentMode
      ? 'bg-transparent backdrop-blur-none shadow-none'
      : 'bg-white/95 backdrop-blur-sm shadow-[0_8px_24px_rgba(15,23,42,0.08)]',
  ];

  return (
    <>
      <motion.header
        variants={{
          visible: { y: 0 },
          hidden: { y: '-100%' },
        }}
        animate={hidden ? 'hidden' : 'visible'}
        transition={{ duration: 0.35, ease: 'easeInOut' }}
        className={`${headerClasses.join(' ')} min-h-[80px]`}
      >
        <div className="container mx-auto px-4 lg:px-6">
          <div className="flex min-h-[80px] items-center justify-between">
            {/* Logo */}
            <div className="flex-shrink-0" style={{ width: 380, paddingLeft: 10, display: 'flex', alignItems: 'center' }}>
              <Link href="/" className="group flex items-center">
                <img
                  src="/images/logos/nobglogo.png"
                  alt="Opti Realty Logo"
                  className={`h-24 w-auto object-contain transition-[filter] duration-300 ${
                    transparentMode ? 'drop-shadow-[0_2px_6px_rgba(15,23,42,0.45)]' : ''
                  }`}
                  style={{ maxWidth: '100%' }}
                />
              </Link>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-1">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.path}
                  className={`group relative px-4 py-2 font-sans transition-colors duration-300 ${
                    transparentMode ? 'text-white hover:text-blue-100' : 'text-charcoal hover:text-blue-600'
                  }`}
                >
                  <span className="relative">
                    {link.name}
                    <span
                      className={`absolute bottom-0 left-0 h-0.5 w-0 transition-all duration-300 group-hover:w-full ${
                        transparentMode ? 'bg-white/90' : 'bg-blue-600'
                      }`}
                    ></span>
                  </span>
                </Link>
              ))}
            </nav>

            {/* Mobile menu button */}
            <div className="lg:hidden">
              <button
                onClick={toggleMobileMenu}
                className={`inline-flex items-center justify-center rounded-md p-2 transition-colors duration-300 ${
                  transparentMode ? 'text-white hover:text-blue-100' : 'text-gray-700 hover:text-blue-600'
                } focus:outline-none`}
                aria-expanded="false"
              >
                <span className="sr-only">Open main menu</span>
                {mobileMenuOpen ? (
                  <FiX className="block h-6 w-6" aria-hidden="true" />
                ) : (
                  <FiMenu className="block h-6 w-6" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              className={`lg:hidden overflow-hidden ${
                transparentMode ? 'bg-slate-900/90 text-white backdrop-blur-md' : 'bg-white/95 backdrop-blur-md'
              }`}
            >
              <div className="space-y-1 px-2 pt-2 pb-3">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    href={link.path}
                    className={`block rounded-md px-3 py-2 font-sans text-base font-medium transition-colors duration-200 ${
                      transparentMode
                        ? 'text-white hover:bg-white/10 hover:text-blue-100'
                        : 'text-charcoal hover:bg-gray-50 hover:text-blue-600'
                    }`}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {link.name}
                  </Link>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>
      {/* Spacer to push content below fixed header */}
      <div className={isGreenwoodPage ? 'h-0' : 'h-20'}></div>
    </>
  );
};

export default Header;
