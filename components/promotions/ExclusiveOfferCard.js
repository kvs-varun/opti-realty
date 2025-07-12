import { FiPhoneCall, FiGift, FiArrowRight, FiX } from 'react-icons/fi';
import { useState, useEffect } from 'react';

export default function ExclusiveOfferCard() {
  const [isVisible, setIsVisible] = useState(false);
  const [showBanner, setShowBanner] = useState(true);

  // Show the offer only once per session, 10s after first visit
  useEffect(() => {
    const hasSeen = localStorage.getItem('exclusiveOfferSeen');
    if (!hasSeen) {
      const timer = setTimeout(() => {
        setIsVisible(true);
        localStorage.setItem('exclusiveOfferSeen', 'true');
      }, 10000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleClose = () => {
    setIsVisible(false);
  };

  const handleBannerClick = () => {
    setIsVisible(true);
  };

  const handleBannerClose = () => {
    setShowBanner(false);
  };

  return (
    <>
      {/* Offer Modal */}
      {isVisible && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-30">
          <div className="relative w-full max-w-md mx-4 rounded-2xl shadow-2xl border border-gray-200 bg-white p-8 flex flex-col items-center animate-cardIn">
            <button
              onClick={handleClose}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 focus:outline-none"
              aria-label="Close offer"
            >
              <span className="text-2xl">&times;</span>
            </button>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2 text-center tracking-tight">Exclusive Corporate Offer</h2>
            <p className="text-base md:text-lg text-gray-600 mb-6 text-center max-w-xs">
              Unlock <span className="font-semibold text-blue-700">18L Cashback</span> on select 3BHK flats.<br />
              Only <span className="font-semibold text-blue-700">10% Down Payment</span>.<br />
              Free Interiors & 50% Off Amenities.<br />
              <span className="text-sm text-gray-400">Limited time. No forms. No hassle.</span>
            </p>
            <a
              href="tel:+919515943506"
              className="w-full flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-blue-700 hover:bg-blue-800 text-white font-semibold text-lg shadow-sm transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2"
            >
              <FiPhoneCall className="text-xl" /> Call Now
            </a>
          </div>
          <style jsx>{`
            .animate-cardIn {
              animation: cardIn 0.5s cubic-bezier(0.16,1,0.3,1);
            }
            @keyframes cardIn {
              0% { opacity: 0; transform: scale(0.95) translateY(40px); }
              100% { opacity: 1; transform: scale(1) translateY(0); }
            }
          `}</style>
        </div>
      )}
      {/* Colorful Corporate Sticky Banner */}
      {showBanner && (
        <div className="fixed bottom-0 left-0 right-0 z-40 w-full animate-bannerIn">
          <div className="relative w-full flex items-center justify-between px-8 py-6 min-h-[80px] bg-gradient-to-r from-blue-50 via-white to-blue-50 shadow-[0_-8px_32px_rgba(0,127,255,0.15)] border-t border-blue-200 overflow-hidden">
            {/* Close Button */}
            <button
              onClick={handleBannerClose}
              className="absolute top-3 right-3 text-gray-400 hover:text-gray-600 focus:outline-none z-20 transition-colors duration-200"
              aria-label="Close banner"
            >
              <FiX className="text-xl" />
            </button>
            {/* Animated Colorful Gradient Background */}
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute inset-0 colorful-gradient" />
            </div>
            {/* Content */}
            <div className="flex items-center gap-8 text-gray-800 relative z-10 flex-1">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <FiGift className="text-2xl text-blue-600 animate-gentlePulse" />
                  <div className="absolute inset-0 blue-glow" />
                </div>
                <div className="flex flex-col">
                  <span className="text-sm font-medium text-blue-600 tracking-wide uppercase">Exclusive Offer</span>
                  <span className="text-lg font-semibold text-gray-900">18L Cashback on 3BHK Flats</span>
                </div>
              </div>
              <div className="hidden md:flex items-center gap-6 text-sm text-gray-600">
                <span className="flex items-center gap-2">
                  <div className="w-1 h-1 bg-orange-400 rounded-full animate-ping" />
                  10% Down Payment
                </span>
                <span className="flex items-center gap-2">
                  <div className="w-1 h-1 bg-green-500 rounded-full animate-ping" style={{animationDelay: '0.5s'}} />
                  Free Interiors
                </span>
                <span className="flex items-center gap-2">
                  <div className="w-1 h-1 bg-blue-500 rounded-full animate-ping" style={{animationDelay: '1s'}} />
                  50% Off Amenities
                </span>
              </div>
            </div>
            <button
              onClick={handleBannerClick}
              className="relative flex items-center gap-3 px-8 py-3 rounded-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-medium text-sm shadow-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 animate-elegantCTA"
              aria-label="Show exclusive offer"
            >
              <span className="flex items-center gap-2">
                View Offer
                <FiArrowRight className="text-lg animate-elegantArrow" />
              </span>
              <div className="absolute inset-0 blue-button-glow" />
            </button>
          </div>
          <style jsx>{`
            .animate-bannerIn {
              animation: bannerIn 0.8s cubic-bezier(0.16,1,0.3,1);
            }
            @keyframes bannerIn {
              0% { opacity: 0; transform: translateY(60px); }
              100% { opacity: 1; transform: translateY(0); }
            }
            .colorful-gradient {
              background: linear-gradient(90deg, 
                rgba(239,246,255,0.8) 0%, 
                rgba(255,255,255,0.9) 25%, 
                rgba(239,246,255,0.8) 50%, 
                rgba(255,255,255,0.9) 75%, 
                rgba(239,246,255,0.8) 100%);
              background-size: 200% 100%;
              animation: elegantMove 8s ease-in-out infinite;
            }
            @keyframes elegantMove {
              0%, 100% { background-position: 0% 50%; }
              50% { background-position: 100% 50%; }
            }
            .blue-glow {
              background: radial-gradient(circle, rgba(59,130,246,0.2) 0%, transparent 70%);
              animation: elegantGlow 3s ease-in-out infinite;
            }
            @keyframes elegantGlow {
              0%, 100% { opacity: 0.3; transform: scale(1); }
              50% { opacity: 0.6; transform: scale(1.2); }
            }
            .animate-gentlePulse {
              animation: gentlePulse 4s ease-in-out infinite;
            }
            @keyframes gentlePulse {
              0%, 100% { transform: scale(1); opacity: 0.8; }
              50% { transform: scale(1.05); opacity: 1; }
            }
            .animate-elegantCTA {
              animation: elegantCTA 2s ease-in-out infinite;
            }
            @keyframes elegantCTA {
              0%, 100% { transform: translateY(0); }
              50% { transform: translateY(-2px); }
            }
            .blue-button-glow {
              background: radial-gradient(circle, rgba(255,255,255,0.15) 0%, transparent 70%);
              animation: elegantButtonGlow 2s ease-in-out infinite;
            }
            @keyframes elegantButtonGlow {
              0%, 100% { opacity: 0; transform: scale(1); }
              50% { opacity: 1; transform: scale(1.1); }
            }
            .animate-elegantArrow {
              animation: elegantArrow 1.5s ease-in-out infinite;
            }
            @keyframes elegantArrow {
              0%, 100% { transform: translateX(0); }
              50% { transform: translateX(4px); }
            }
          `}</style>
        </div>
      )}
    </>
  );
} 