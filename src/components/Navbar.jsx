import { cn } from "@/lib/utils";
import { Menu, X, Download, Mail, Briefcase } from "lucide-react";
import { useEffect, useState } from "react";

export const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 20;
      setScrolled(isScrolled);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  const handleDownloadCV = () => {
    // Show popup instead of direct download
    setShowPopup(true);
    // For actual download, uncomment below:
    // const link = document.createElement('a');
    // link.href = '/path-to-your-cv.pdf';
    // link.download = 'Saiful_Rizal_CV.pdf';
    // link.click();
  };

  const handleContact = () => {
    // Scroll to contact section
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleClosePopup = () => {
    setShowPopup(false);
  };

  // Close mobile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (isMenuOpen && !event.target.closest('nav')) {
        setIsMenuOpen(false);
      }
    };

    if (isMenuOpen) {
      document.addEventListener('click', handleClickOutside);
    }

    return () => {
      document.removeEventListener('click', handleClickOutside);
    };
  }, [isMenuOpen]);

  return (
    <>
      {/* Custom animations */}
      <style>{`
        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fadeInScale {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes bounce {
          0%, 20%, 53%, 80%, 100% {
            transform: translate3d(0,0,0);
          }
          40%, 43% {
            transform: translate3d(0, -5px, 0);
          }
          70% {
            transform: translate3d(0, -3px, 0);
          }
          90% {
            transform: translate3d(0, -1px, 0);
          }
        }

        @keyframes shimmer {
          0% {
            background-position: -200% 0;
          }
          100% {
            background-position: 200% 0;
          }
        }

        .animate-slide-down {
          animation: slideDown 0.3s ease-out;
        }

        .animate-fade-in-scale {
          animation: fadeInScale 0.3s ease-out;
        }

        .animate-bounce-hover:hover {
          animation: bounce 0.6s ease-in-out;
        }

        .text-shimmer {
          background: linear-gradient(
            90deg,
            #0ea5e9 25%,
            #38bdf8 50%,
            #0ea5e9 75%
          );
          background-size: 200% 100%;
          background-clip: text;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: shimmer 3s ease-in-out infinite;
        }

        .glass-effect {
          backdrop-filter: blur(12px);
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
        }

        .glass-effect-popup {
          backdrop-filter: blur(20px);
          background: rgba(255, 255, 255, 0.95);
          border: 1px solid rgba(255, 255, 255, 0.3);
        }

        .button-pulse {
          position: relative;
          overflow: hidden;
        }

        .button-pulse::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(
            90deg,
            transparent,
            rgba(255, 255, 255, 0.3),
            transparent
          );
          transition: left 0.5s;
        }

        .button-pulse:hover::before {
          left: 100%;
        }
      `}</style>

      <nav className="fixed w-full z-45 py-5">
        <div className="container flex items-center justify-between animate-slide-down">
          {/* Logo */}
          <a
            className="text-2xl font-bold flex items-center ml-4 sm:ml-0 animate-bounce-hover"
            href="#hero"
          >
            <span className="relative z-10">
              <span className="text-shimmer">Saiful</span>{" "}
              <span className="text-sky-500 transition-colors duration-300 hover:text-sky-600">Rizal</span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-3 mr-8 animate-fade-in-scale">
            <button
              onClick={handleContact}
              className="flex items-center gap-2 px-4 py-2 border border-sky-500 text-sky-500 rounded-lg hover:bg-sky-500 hover:text-white transition-all duration-300 hover:scale-105 button-pulse hover:shadow-md hover:shadow-sky-500/25 transform hover:-translate-y-1"
            >
              <Mail size={16} className="transition-transform duration-300 group-hover:rotate-12" />
              <span className="text-sm font-medium">Contact</span>
            </button>
            
            <button
              onClick={handleDownloadCV}
              className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-sky-500 to-sky-600 text-white rounded-lg hover:from-sky-600 hover:to-sky-700 transition-all duration-300 hover:scale-105 button-pulse hover:shadow-md hover:shadow-sky-500/30 transform hover:-translate-y-1"
            >
              <Download size={16} className="transition-transform duration-300 group-hover:animate-bounce" />
              <span className="text-sm font-medium">Download CV</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen((prev) => !prev)}
            className="md:hidden p-3 text-gray-700 z-50 relative rounded-lg hover:bg-sky-500/10 transition-all duration-300 hover:scale-110 animate-bounce-hover"
            aria-label={isMenuOpen ? "Close Menu" : "Open Menu"}
          >
            <div className={`transition-all duration-300 ${isMenuOpen ? 'rotate-180' : 'rotate-0'}`}>
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </div>
          </button>

          {/* Mobile Navigation Menu */}
          <div
            className={cn(
              "fixed inset-0 glass-effect z-40 flex flex-col items-center justify-center",
              "transition-all duration-500 md:hidden",
              isMenuOpen
                ? "opacity-100 pointer-events-auto"
                : "opacity-0 pointer-events-none"
            )}
          >
            <div className={`flex flex-col space-y-6 text-lg text-center px-4 transition-all duration-500 ${
              isMenuOpen ? 'transform translate-y-0 opacity-100' : 'transform translate-y-10 opacity-0'
            }`}>
              <button
                onClick={() => {
                  handleContact();
                  setIsMenuOpen(false);
                }}
                className="flex items-center justify-center gap-2 px-6 py-3 border border-sky-500 text-sky-500 rounded-lg hover:bg-sky-500 hover:text-white transition-all duration-300 hover:scale-105 button-pulse hover:shadow-md hover:shadow-sky-500/25 transform hover:-translate-y-1 animate-fade-in-scale"
              >
                <Mail size={18} />
                <span className="font-medium">Contact</span>
              </button>
              
              <button
                onClick={() => {
                  handleDownloadCV();
                  setIsMenuOpen(false);
                }}
                className="flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-sky-500 to-sky-600 text-white rounded-lg hover:from-sky-600 hover:to-sky-700 transition-all duration-300 hover:scale-105 button-pulse hover:shadow-md hover:shadow-sky-500/30 transform hover:-translate-y-1 animate-fade-in-scale"
              >
                <Download size={18} />
                <span className="font-medium">Download CV</span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* CV Download Popup */}
      <div
        className={`fixed inset-0 flex items-center justify-center z-50 bg-black/40 backdrop-blur-sm transition-all duration-500 ${
          showPopup ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div
          className={`glass-effect-popup rounded-2xl shadow-2xl border border-white/20 p-8 min-w-[320px] max-w-[90vw] text-center transform transition-all duration-500 ${
            showPopup ? 'scale-100 opacity-100 translate-y-0' : 'scale-90 opacity-0 translate-y-10'
          }`}
        >
          <div className="mb-6">
            <div className="w-20 h-20 bg-gradient-to-br from-sky-500/20 to-sky-600/20 rounded-full flex items-center justify-center mx-auto mb-6 animate-bounce-hover">
              <Briefcase className="w-10 h-10 text-sky-500 animate-pulse" />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-3 animate-fade-in-scale">CV Download</h3>
            <p className="text-gray-600 text-lg animate-fade-in-scale">Sedang dalam proses pengembangan</p>
          </div>
          <button
            onClick={handleClosePopup}
            className="px-8 py-3 rounded-full bg-gradient-to-r from-sky-500 to-sky-600 text-white hover:from-sky-600 hover:to-sky-700 transition-all duration-300 hover:scale-105 font-medium shadow-lg hover:shadow-sky-500/30 button-pulse transform hover:-translate-y-1"
          >
            Tutup
          </button>
        </div>
      </div>
    </>
  );
};