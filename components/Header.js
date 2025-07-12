import Link from 'next/link';
import { motion, AnimatePresence, useScroll } from 'framer-motion';
import { useEffect, useState } from 'react';
import { FiMenu, FiX, FiChevronDown } from 'react-icons/fi';

const Header = () => {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useScroll();
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(scrollY.current > 50);
    };
    handleScroll();
  }, [scrollY]);

  useScroll();
  useEffect(() => {
    const handleScroll = () => {
      const latest = scrollY.current;
      const previous = scrollY.getPrevious();
      if (latest > previous && latest > 150) {
        setHidden(true);
      } else {
        setHidden(false);
      }
    };
    handleScroll();
  }, [scrollY]);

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

  return (
    <>
      <motion.header
        variants={{
          visible: { y: 0 },
          hidden: { y: '-100%' },
        }}
        animate={hidden ? 'hidden' : 'visible'}
        transition={{ duration: 0.35, ease: 'easeInOut' }}
        className={`fixed w-full top-0 z-50 transition-all duration-300 shadow-[0_2px_10px_rgba(0,0,0,0.1)] bg-white/95 backdrop-blur-sm min-h-[80px]`}
        style={{ boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}
      >
        <div className="container mx-auto px-4 lg:px-6">
          <div className="flex justify-between items-center min-h-[80px]">
            {/* Logo */}
            <div className="flex-shrink-0" style={{ width: 280, paddingLeft: 40, display: 'flex', alignItems: 'center' }}>
              <Link href="/" className="flex items-center group">
                  <img
                    src="/nobglogo.png"
                    alt="Opti Realty Logo"
                    className="h-24 w-auto object-contain"
                    style={{ maxWidth: '100%' }}
                  />
                  {/* If you want a text logo, uncomment below and style as needed */}
                  {/* <span className="ml-3 font-extrabold text-[28px] text-[#1a365d] tracking-tight" style={{ fontFamily: 'Montserrat, Inter, sans-serif' }}>
                    Opti Realty
                  </span> */}
              </Link>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-1">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.path}
                  className="relative px-4 py-2 text-gray-700 hover:text-blue-600 transition-colors duration-300 group"
                >
                  <span className="relative">
                    {link.name}
                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
                  </span>
                </Link>
              ))}
            </nav>

            {/* Mobile menu button */}
            <div className="lg:hidden">
              <button
                onClick={toggleMobileMenu}
                className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-blue-600 focus:outline-none"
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
              className="lg:hidden bg-white/95 backdrop-blur-md overflow-hidden"
            >
              <div className="px-2 pt-2 pb-3 space-y-1">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    href={link.path}
                    className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50"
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
      <div className="h-20"></div>
    </>
  );
};

export default Header;
