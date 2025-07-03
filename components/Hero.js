import { motion } from 'framer-motion';
import Link from 'next/link';

// Fully custom, premium animated SVG for Opti Realty
const AnimatedIllustration = () => (
  <svg
    viewBox="0 0 600 480"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-full max-w-[520px] h-auto"
    style={{ display: 'block', minHeight: 380 }}
  >
    <style>{`
      .or-bar {
        transform-origin: bottom;
        animation: orBarGrow 2.8s cubic-bezier(.4,2,.6,1) infinite alternate;
      }
      .or-bar2 { animation-delay: 0.5s; }
      .or-bar3 { animation-delay: 1s; }
      @keyframes orBarGrow {
        0% { transform: scaleY(0.7); }
        100% { transform: scaleY(1); }
      }
      .or-coin {
        animation: orCoinFloat 3.2s ease-in-out infinite alternate;
      }
      .or-coin2 { animation-delay: 1.2s; }
      .or-coin3 { animation-delay: 2.1s; }
      @keyframes orCoinFloat {
        0% { transform: translateY(0); }
        100% { transform: translateY(-22px); }
      }
      .or-home {
        animation: orHomePulse 2.5s cubic-bezier(.4,2,.6,1) infinite alternate;
      }
      @keyframes orHomePulse {
        0% { transform: scale(1) translateY(0); }
        100% { transform: scale(1.04) translateY(-8px); }
      }
      .or-glow {
        filter: drop-shadow(0 0 18px #007FFF55);
      }
      .or-glass {
        fill: url(#glassGrad);
        opacity: 0.7;
        backdrop-filter: blur(6px);
      }
    `}</style>
    {/* Glassmorphism Gradient */}
    <defs>
      <radialGradient id="glassGrad" cx="50%" cy="50%" r="80%">
        <stop offset="0%" stopColor="#fff" stopOpacity="0.9"/>
        <stop offset="100%" stopColor="#e6f0fa" stopOpacity="0.5"/>
      </radialGradient>
      <linearGradient id="blueGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#007FFF"/>
        <stop offset="100%" stopColor="#009F73"/>
      </linearGradient>
    </defs>
    {/* Shadow ellipse for depth */}
    <ellipse cx="300" cy="410" rx="210" ry="22" fill="#222" opacity="0.07"/>
    {/* Skyline/Skyscraper group */}
    <g>
      {/* Main skyscraper */}
      <rect x="90" y="170" width="54" height="180" rx="14" fill="#007FFF" className="or-glow"/>
      <rect x="110" y="190" width="16" height="140" rx="6" fill="#fff" opacity="0.7"/>
      {/* Side buildings */}
      <rect x="60" y="220" width="24" height="100" rx="8" fill="#009F73"/>
      <rect x="160" y="210" width="18" height="120" rx="7" fill="#222" opacity="0.8"/>
      {/* Windows */}
      <rect x="100" y="210" width="8" height="18" rx="2" fill="#fff" opacity="0.5"/>
      <rect x="100" y="250" width="8" height="18" rx="2" fill="#fff" opacity="0.5"/>
      <rect x="100" y="290" width="8" height="18" rx="2" fill="#fff" opacity="0.5"/>
    </g>
    {/* Bar Chart (Investment Growth) */}
    <g>
      <rect x="230" y="260" width="22" height="70" rx="7" fill="#009F73" className="or-bar"/>
      <rect x="260" y="230" width="22" height="100" rx="7" fill="#007FFF" className="or-bar or-bar2"/>
      <rect x="290" y="200" width="22" height="130" rx="7" fill="#222" className="or-bar or-bar3"/>
      {/* Upward arrow for growth */}
      <polyline points="255,220 270,200 285,220" fill="none" stroke="#009F73" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
    </g>
    {/* Home icon with rupee, glassmorphism, and pulse */}
    <g className="or-home">
      {/* Glass effect base */}
      <rect x="400" y="250" width="70" height="54" rx="12" className="or-glass"/>
      {/* House outline */}
      <rect x="400" y="250" width="70" height="54" rx="12" fill="none" stroke="#007FFF" strokeWidth="3"/>
      {/* Roof */}
      <polygon points="435,230 400,250 470,250" fill="#009F73"/>
      {/* Door */}
      <rect x="432" y="278" width="16" height="20" rx="3" fill="#007FFF"/>
      {/* Rupee symbol */}
      <text x="440" y="270" fontSize="22" fontWeight="bold" fill="#009F73">₹</text>
    </g>
    {/* Cashback/Credit Card Icon with glow */}
    <g className="or-glow">
      <rect x="340" y="120" width="60" height="36" rx="10" fill="#fff" stroke="#009F73" strokeWidth="2"/>
      <rect x="355" y="135" width="28" height="7" rx="2" fill="#007FFF"/>
      <circle cx="385" cy="150" r="5" fill="#009F73"/>
    </g>
    {/* Floating Coins */}
    <g>
      <circle cx="180" cy="110" r="15" fill="#f6ad55" stroke="#fff" strokeWidth="3" className="or-coin or-coin1"/>
      <circle cx="320" cy="80" r="11" fill="#f6ad55" stroke="#fff" strokeWidth="2" className="or-coin or-coin2"/>
      <circle cx="470" cy="160" r="13" fill="#f6ad55" stroke="#fff" strokeWidth="2" className="or-coin or-coin3"/>
    </g>
    {/* Futuristic glass panel (isometric) */}
    <g opacity="0.7">
      <polygon points="210,340 250,320 290,340 250,360" fill="url(#glassGrad)"/>
    </g>
    {/* Caption below illustration */}
    <text x="50%" y="465" textAnchor="middle" fontSize="20" fontWeight="bold" fill="#222" opacity="0.7" style={{ fontFamily: 'Montserrat, Inter, sans-serif' }}>
      Real Estate Reinvented: Cashback, Rental Income, Ownership.
    </text>
  </svg>
);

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

const Hero = () => {
  return (
    <section className="relative w-full min-h-[600px] bg-white flex flex-col md:flex-row items-center justify-center px-4 md:px-0" style={{ fontFamily: 'Montserrat, Inter, sans-serif' }}>
      {/* Left: Animated Illustration */}
      <div className="flex-1 flex items-center justify-center min-h-[400px] py-8 md:py-0">
        <AnimatedIllustration />
      </div>
      {/* Right: Content */}
      <motion.div
        className="flex-1 flex flex-col items-start justify-center max-w-xl px-4 md:px-12 z-10"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.h1
          variants={itemVariants}
          className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-[#1a365d] mb-6 leading-tight"
        >
          Own More. Pay Less. Profit Always.
        </motion.h1>
        <motion.p
          variants={itemVariants}
          className="text-lg md:text-2xl text-[#1a365d] mb-8 max-w-lg"
        >
          Real Estate reimagined with Cashback + Rental Earnings. Own property for just 10% of its value.
        </motion.p>
        <motion.div variants={itemVariants} className="flex space-x-4">
          <Link href="/contact" passHref legacyBehavior>
            <motion.a
              className="bg-[#f6ad55] hover:bg-[#ffd488] text-[#1a365d] font-bold py-3 px-8 rounded-full text-base shadow-md transition-colors duration-300"
              whileHover={{ scale: 1.05, boxShadow: '0px 0px 12px #f6ad55' }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              Book a Visit
            </motion.a>
          </Link>
          <Link href="/projects" passHref legacyBehavior>
            <motion.a
              className="bg-[#1a365d] hover:bg-[#274472] text-white font-bold py-3 px-8 rounded-full text-base shadow-md transition-colors duration-300"
              whileHover={{ scale: 1.05 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              Explore Projects
            </motion.a>
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
