import Link from 'next/link';
import { motion } from 'framer-motion';
import { FiMail, FiPhone, FiMapPin, FiArrowUpRight } from 'react-icons/fi';

const Footer = () => {

  const contactItems = [
    { icon: FiMapPin, text: 'SY: 11, KRISHE EMERALD, KONDAPUR MAIN ROAD, LAXMI CYBER CITY, WHITEFIELDS, HYDERABAD, 500081',
      url: 'https://www.google.com/maps?q=SY:+11,+KRISHE+EMERALD,+KONDAPUR+MAIN+ROAD,+LAXMI+CYBER+CITY,+WHITEFIELDS,+HYDERABAD,+500081'
    },
    { 
      icon: FiPhone, 
      text: '+91 95159 43506',
      url: 'tel:+919515943506' 
    },
    { 
      icon: FiPhone, 
      text: '+91 78934 36702',
      url: 'tel:+917893436702'
    },
    { 
      icon: FiPhone, 
      text: '+91 81210 60707',
      url: 'tel:+918121060707'
    },
    { 
      icon: FiMail, 
      text: 'info@optirealty.com',
      url: 'mailto:info@optirealty.com' 
    }
  ];

  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1]
      }
    }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };
  const quickLinks = [
    { name: 'About Us', path: '/about' },
    { name: 'Projects', path: '/projects' },
    { name: 'Products', path: '/products' },
    { name: 'Legal', path: '/legal' },
  ];

  return (
    <motion.footer 
      className="bg-gray-900 text-gray-300"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      variants={staggerContainer}
    >
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-24 lg:gap-32">
          {/* About Section */}
          <motion.div 
            className=""
            variants={fadeInUp}
          >
            <motion.h3 
              className="text-2xl font-bold text-white mb-4 flex items-center"
              whileHover={{ x: 3 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              Opti Realty
              <FiArrowUpRight className="ml-1 opacity-0 group-hover:opacity-100 transition-opacity" />
            </motion.h3>
            <p className="text-gray-400 text-sm max-w-md">
              Pioneering real estate investment with our unique 50% cashback and 40% rental return model, making property ownership accessible and profitable.
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div variants={fadeInUp} className="">
            <h3 className="text-lg font-semibold text-white tracking-wider mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <motion.li 
                  key={link.name}
                  variants={fadeInUp}
                  custom={index}
                >
                  <Link 
                    href={link.path} 
                    className="group flex items-center text-gray-400 hover:text-blue-400 transition-colors duration-300"
                  >
                    <span className="mr-2">→</span>
                    <span className="relative group-hover:after:scale-x-100 after:absolute after:bottom-0 after:left-0 after:w-full after:h-px after:bg-blue-400 after:scale-x-0 after:origin-left after:transition-transform after:duration-300">
                      {link.name}
                    </span>
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div variants={fadeInUp} className="">
            <h3 className="text-lg font-semibold text-white tracking-wider mb-6">Contact Info</h3>
            <div className="space-y-4 text-sm">
              {contactItems.map((item, index) => {
                const content = (
                  <div className="flex items-start space-x-3 group">
                    <item.icon className="mt-1 flex-shrink-0 text-blue-400 group-hover:text-blue-300 transition-colors duration-300" />
                    <span className="text-gray-400 group-hover:text-white transition-colors duration-300">
                      {item.text}
                    </span>
                  </div>
                );

                return item.url ? (
                  <motion.a 
                    key={index}
                    href={item.url}
                    className="block"
                    whileHover={{ x: 3 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 10 }}
                  >
                    {content}
                  </motion.a>
                ) : (
                  <motion.div 
                    key={index}
                    className="cursor-default"
                    whileHover={{ x: 3 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 10 }}
                  >
                    {content}
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>

        <motion.div 
          className="mt-16 pt-6 border-t border-gray-800 text-center"
          variants={fadeInUp}
        >
          <p className="text-sm text-gray-500">
            &copy; {new Date().getFullYear()} Opti Realty. All Rights Reserved.
          </p>
        </motion.div>
      </div>
    </motion.footer>
  );
};

export default Footer;
