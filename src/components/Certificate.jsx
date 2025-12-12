import { Award, ExternalLink, ChevronLeft, ChevronRight } from "lucide-react";
import React, { useRef, useEffect, useState } from "react";

const certificates = [
  {
    id: 1,
    title: "Penetration Tester | Bug Hunter | LPT Master",
    description: "Certificate Punggawa Cyber Security",
    image: "projects/Saiful Rizal - IOS Pentesting.jpg",
    category: "Security",
    url: "#",
  },
  {
    id: 2,
    title: "Sekolah Ilmiah Tahun 2025",
    description: "Certificate UKM SKIM Politeknik Negeri Jember",
    image: "projects/Sertifikatku/Sekolah Ilmiah.png",
    category: "Academic",
    url: "#",
  },
  {
    id: 3,
    title: "Mastering the Balance, Achieving Success: A Journey In Entrepreneurship",
    description: "Certificate Unit Kewirausahaan Pascasarjana UGM",
    image: "public/projects/Unit Kewirausahaan.jpg",
    category: "Business",
    url: "#",
  },
  {
    id: 4,
    title: "Model G2R Tetrapreneurship: Inovasi Perencanaan Bisnis",
    description: "Certificate Bidang Kewirausahaan HMP-UGM",
    image: "projects/Sertifikat Peserta Workshop Business Plan KWU.UGM 2024.jpg",
    category: "Business",
    url: "#",
  },
  {
    id: 5,
    title: "Webinar Satu Siswa Satu Buku MediaGuru",
    description: "Certificate MediaGuru",
    image: "projects/Webinar satu.jpg",
    category: "Education",
    url: "#",
  },
  {
    id: 6,
    title: "Failing Forward: Turning Setbacks into Growth In Tech",
    description: "Certificate Indosat Ooredoo Hutchison Digital Camp",
    image: "projects/reschedule-idcamp-alumni.jpg",
    category: "Technology",
    url: "#",
  },
  {
    id: 7,
    title: "When Business Questions Meet Machine Learning",
    description: "Certificate Indosat Ooredoo Hutchison Digital Camp",
    image: "projects/idcamp-x-dicoding.jpg",
    category: "Machine Learning",
    url: "#",
  },
  {
    id: 8,
    title: "ML In Google Cloud | Training dan Deployment Model",
    description: "Certificate Indosat Ooredoo Hutchison Digital Camp",
    image: "projects/devcoach-195.jpg",
    category: "Cloud Computing",
    url: "#",
  },
  {
    id: 9,
    title: "Kotlin 101 | Mengenal Spesial Classes dan Collection",
    description: "Certificate Dicoding Event",
    image: "projects/devcoach-195.jpg",
    category: "Programming",
    url: "#",
  },
  {
    id: 10,
    title: "Data Enginering | ETL : Skill Wajib Bagi Seorang Data Engineer",
    description: "Certificate Dicoding Event",
    image: "projects/devcoach-194.jpg",
    category: "Data Engineering",
    url: "#",
  },
  {
    id: 11,
    title: "React | Hooks Mengubah Segalanya!",
    description: "Certificate Dicoding Event",
    image: "projects/devcoach-193.jpg",
    category: "Web Development",
    url: "#",
  },
  {
    id: 12,
    title: "Soft Skill | Penangkal Nirwaktu : Atur Prioritas dengan Lebih Cerdas",
    description: "Certificate Dicoding Event",
    image: "projects/devcoach-192.jpg",
    category: "Soft Skills",
    url: "#",
  },
  {
    id: 13,
    title: "Flutter | Ciptakan Animasi Epik dengan Animation",
    description: "Certificate Dicoding Event",
    image: "projects/devcoach-179-flutter-.jpg",
    category: "Mobile Development",
    url: "#",
  },
  {
    id: 14,
    title: "IOS | Mendalami SwiftUI, UI Framework Masa Depan",
    description: "Certificate Dicoding Event",
    image: "projects/devcoach-173-ios.jpg",
    category: "Mobile Development",
    url: "#",
  },
  {
    id: 15,
    title: "Code Generations and Optimization",
    description: "Ceritivicate IBM Student Developer Initiative",
    image: "projects/Sertifikat IBM Wave 5 - Saiful Rizal_page-0001.jpg",
    category: "Mobile Development",
    url: "#",
  },
];

const categoryColors = {
  Security: "bg-red-500/10 text-red-600 border-red-200",
  Academic: "bg-sky-500/10 text-sky-600 border-sky-200",
  Business: "bg-emerald-500/10 text-emerald-600 border-emerald-200",
  Education: "bg-blue-500/10 text-blue-600 border-blue-200",
  Technology: "bg-orange-500/10 text-orange-600 border-orange-200",
  "Machine Learning": "bg-cyan-500/10 text-cyan-600 border-cyan-200",
  "Cloud Computing": "bg-indigo-500/10 text-indigo-600 border-indigo-200",
  Programming: "bg-violet-500/10 text-violet-600 border-violet-200",
  "Data Engineering": "bg-teal-500/10 text-teal-600 border-teal-200",
  "Web Development": "bg-blue-600/10 text-blue-700 border-blue-200",
  "Soft Skills": "bg-slate-500/10 text-slate-600 border-slate-200",
  "Mobile Development": "bg-sky-600/10 text-sky-700 border-sky-200",
};

export const Certificate = () => {
  const scrollRef = useRef(null);
  const sectionRef = useRef(null);
  const cardRefs = useRef([]);
  
  const [isVisible, setIsVisible] = useState(false);
  const [visibleCards, setVisibleCards] = useState(new Set());
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  // Check if mobile
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Check scroll position to enable/disable arrows
  const checkScrollPosition = () => {
    const container = scrollRef.current;
    if (!container) return;

    setCanScrollLeft(container.scrollLeft > 0);
    setCanScrollRight(
      container.scrollLeft < container.scrollWidth - container.clientWidth - 10
    );
  };

  // Manual scroll functions
  const scrollLeft = () => {
    const container = scrollRef.current;
    if (!container) return;
    
    if (isMobile) {
      const cardWidth = 280;
      const gap = 16;
      const scrollStep = cardWidth + gap;
      container.scrollBy({ left: -scrollStep, behavior: 'smooth' });
    } else {
      const cardWidth = 320;
      const gap = 24;
      const scrollStep = cardWidth + gap;
      container.scrollBy({ left: -scrollStep, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    const container = scrollRef.current;
    if (!container) return;
    
    if (isMobile) {
      const cardWidth = 280;
      const gap = 16;
      const scrollStep = cardWidth + gap;
      container.scrollBy({ left: scrollStep, behavior: 'smooth' });
    } else {
      const cardWidth = 320;
      const gap = 24;
      const scrollStep = cardWidth + gap;
      container.scrollBy({ left: scrollStep, behavior: 'smooth' });
    }
  };

  // Intersection Observer for scroll animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.target === sectionRef.current && entry.isIntersecting) {
            setIsVisible(true);
          }
          
          // Handle individual certificate cards
          const cardIndex = cardRefs.current.indexOf(entry.target);
          if (cardIndex !== -1 && entry.isIntersecting) {
            setTimeout(() => {
              setVisibleCards(prev => new Set([...prev, cardIndex]));
            }, cardIndex * 100);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: "-30px"
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    cardRefs.current.forEach(ref => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  // Auto-scroll functionality
  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    let interval = setInterval(() => {
      if (isMobile) {
        const cardWidth = 280;
        const gap = 16;
        const scrollStep = cardWidth + gap;
        
        if (container.scrollLeft >= container.scrollWidth - container.clientWidth) {
          container.scrollLeft = 0;
        } else {
          container.scrollBy({ left: scrollStep, behavior: 'smooth' });
        }
      } else {
        const cardWidth = 320;
        const gap = 24;
        const scrollStep = cardWidth + gap;
        
        if (container.scrollLeft >= container.scrollWidth - container.clientWidth) {
          container.scrollLeft = 0;
        } else {
          container.scrollBy({ left: scrollStep, behavior: 'smooth' });
        }
      }
    }, isMobile ? 3000 : 4000);

    const pauseScroll = () => clearInterval(interval);
    const resumeScroll = () => {
      clearInterval(interval);
      interval = setInterval(() => {
        if (isMobile) {
          const cardWidth = 280;
          const gap = 16;
          const scrollStep = cardWidth + gap;
          
          if (container.scrollLeft >= container.scrollWidth - container.clientWidth) {
            container.scrollLeft = 0;
          } else {
            container.scrollBy({ left: scrollStep, behavior: 'smooth' });
          }
        } else {
          const cardWidth = 320;
          const gap = 24;
          const scrollStep = cardWidth + gap;
          
          if (container.scrollLeft >= container.scrollWidth - container.clientWidth) {
            container.scrollLeft = 0;
          } else {
            container.scrollBy({ left: scrollStep, behavior: 'smooth' });
          }
        }
      }, isMobile ? 3000 : 4000);
    };

 
    container.addEventListener('scroll', checkScrollPosition);
    container.addEventListener('mouseenter', pauseScroll);
    container.addEventListener('mouseleave', resumeScroll);
    container.addEventListener('touchstart', pauseScroll);
    container.addEventListener('touchend', resumeScroll);

    checkScrollPosition();

    return () => {
      clearInterval(interval);
      if (container) {
        container.removeEventListener('scroll', checkScrollPosition);
        container.removeEventListener('mouseenter', pauseScroll);
        container.removeEventListener('mouseleave', resumeScroll);
        container.removeEventListener('touchstart', pauseScroll);
        container.removeEventListener('touchend', resumeScroll);
      }
    };
      }, [isMobile])
  return (
    <section 
      id="certificates" 
      ref={sectionRef}
      className="py-8 md:py-20 px-4 relative overflow-hidden"
    >
      <div className="container mx-auto max-w-7xl relative z-10">
        {/* Header */}
        <div className={`text-center mb-8 md:mb-16 transition-all duration-800 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <div className="inline-flex items-center gap-2 md:gap-3 px-3 md:px-4 py-2 bg-sky-500/10 rounded-full mb-3 md:mb-6 backdrop-blur-sm border border-sky-500/20 hover:bg-sky-500/15 transition-colors duration-300">
            <Award className="w-4 h-4 md:w-5 md:h-5 text-sky-600 animate-pulse" />
            <span className="text-xs md:text-sm font-medium text-sky-600">Achievements</span>
          </div>
          
          <h2 className="text-4xl sm:text-4xl md:text-5xl lg:text-5xl font-bold mb-3 md:mb-6 bg-gradient-to-r from-slate-800 via-sky-600 to-slate-800 bg-clip-text text-transparent px-4 leading-tight">
            My Certificates
          </h2>
          
          <p className="text-sm md:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed px-4">
            A collection of certifications, training experiences, and recognitions I've earned throughout my journey in
            <span className="text-sky-600 font-medium"> skill</span> dan 
            <span className="text-sky-600 font-medium"> expertise</span> di berbagai bidang teknologi
          </p>
        </div>

        {/* Certificates Carousel with Navigation */}
        <div className={`relative transition-all duration-800 delay-300 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        } ${isMobile ? 'max-w-xs mx-auto' : 'max-w-5xl mx-auto'}`}>
          
          {/* Left Arrow - Hidden on mobile */}
          {!isMobile && (
            <button
              onClick={scrollLeft}
              disabled={!canScrollLeft}
              className={`absolute -left-16 lg:-left-20 top-1/2 -translate-y-1/2 z-20 w-12 lg:w-14 h-12 lg:h-14 rounded-full bg-gradient-to-r from-white/95 to-white/90 backdrop-blur-md border border-slate-200/60 shadow-lg flex items-center justify-center transition-all duration-500 hover:bg-gradient-to-r hover:from-sky-500/10 hover:to-white hover:scale-110 hover:shadow-2xl hover:shadow-sky-500/20 hover:-translate-x-1 disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:scale-100 disabled:hover:translate-x-0 group ${
                canScrollLeft ? 'text-slate-700 hover:text-sky-600' : 'text-slate-400'
              }`}
            >
              <ChevronLeft className="w-6 lg:w-7 h-6 lg:h-7 transition-transform duration-300 group-hover:scale-110 group-hover:-translate-x-0.5" />
            </button>
          )}

          {/* Right Arrow - Hidden on mobile */}
          {!isMobile && (
            <button
              onClick={scrollRight}
              disabled={!canScrollRight}
              className={`absolute -right-16 lg:-right-20 top-1/2 -translate-y-1/2 z-20 w-12 lg:w-14 h-12 lg:h-14 rounded-full bg-gradient-to-l from-white/95 to-white/90 backdrop-blur-md border border-slate-200/60 shadow-lg flex items-center justify-center transition-all duration-500 hover:bg-gradient-to-l hover:from-sky-500/10 hover:to-white hover:scale-110 hover:shadow-2xl hover:shadow-sky-500/20 hover:translate-x-1 disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:scale-100 disabled:hover:translate-x-0 group ${
                canScrollRight ? 'text-slate-700 hover:text-sky-600' : 'text-slate-400'
              }`}
            >
              <ChevronRight className="w-6 lg:w-7 h-6 lg:h-7 transition-transform duration-300 group-hover:scale-110 group-hover:translate-x-0.5" />
            </button>
          )}

          {/* Certificates Container */}
          <div
            ref={scrollRef}
            className={`flex overflow-x-auto scroll-smooth pb-4 ${
              isMobile 
                ? 'snap-x snap-mandatory gap-4 px-2' 
                : 'gap-6 overflow-x-hidden'
            }`}
            style={{
              scrollbarWidth: 'none',
              msOverflowStyle: 'none',
              WebkitScrollbar: { display: 'none' }
            }}
          >
            {certificates.map((cert, index) => {
              const isCardVisible = visibleCards.has(index);
              
              return (
                <div
                  key={cert.id}
                  ref={el => cardRefs.current[index] = el}
                  className={`group relative flex-shrink-0 ${
                    isMobile 
                      ? 'w-72 snap-center' 
                      : 'w-80'
                  } bg-gradient-to-br from-white to-white/50 backdrop-blur-sm border border-slate-200/50 rounded-xl md:rounded-2xl overflow-hidden transition-all duration-700 hover:scale-[1.02] hover:shadow-2xl hover:shadow-sky-500/10 ${
                    isCardVisible 
                      ? 'opacity-100 translate-y-0 scale-100' 
                      : 'opacity-0 translate-y-8 scale-95'
                  }`}
                  style={{ 
                    transitionDelay: isCardVisible ? `${index * 100}ms` : "0ms"
                  }}
                >
                  {/* Image Container */}
                  <div className={`relative ${isMobile ? 'h-40' : 'h-48'} bg-gradient-to-br from-slate-100/20 to-slate-50/5 overflow-hidden`}>
                    <img
                      src={cert.image}
                      alt={cert.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      loading="lazy"
                      onError={(e) => {
                        e.target.src = `data:image/svg+xml;base64,${btoa(`
                          <svg width="320" height="192" xmlns="http://www.w3.org/2000/svg">
                            <rect width="320" height="192" fill="#f1f5f9"/>
                            <text x="160" y="96" text-anchor="middle" dy=".3em" fill="#64748b" font-family="Arial, sans-serif" font-size="14">Certificate</text>
                          </svg>
                        `)}`;
                      }}
                    />
                    
                    {/* Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    
                    {/* Category Badge */}
                    <div className={`absolute ${isMobile ? 'top-3 left-3 px-2 py-1 text-xs' : 'top-4 left-4 px-3 py-1 text-xs'} rounded-full font-medium border backdrop-blur-sm transform transition-all duration-300 group-hover:scale-110 ${categoryColors[cert.category] || 'bg-slate-500/10 text-slate-600 border-slate-200'}`}>
                      {cert.category}
                    </div>
                  </div>

                  {/* Content */}
                  <div className={`${isMobile ? 'p-4' : 'p-6'} space-y-3 md:space-y-4`}>
                    <div className="space-y-2">
                      <h3 className={`${isMobile ? 'text-base' : 'text-lg'} font-bold leading-tight text-slate-800 group-hover:text-sky-600 transition-colors duration-300 line-clamp-2`}>
                        {cert.title}
                      </h3>
                      <p className={`${isMobile ? 'text-xs' : 'text-sm'} text-slate-600 leading-relaxed line-clamp-2`}>
                        {cert.description}
                      </p>
                    </div>
                  </div>

                  {/* Hover Glow Effect */}
                  <div className="absolute inset-0 rounded-xl md:rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                    <div className="absolute inset-0 rounded-xl md:rounded-2xl bg-gradient-to-r from-sky-500/10 via-transparent to-blue-500/10" />
                  </div>

                  {/* Loading shimmer effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -skew-x-12 opacity-0 group-hover:opacity-100 group-hover:animate-shimmer transition-opacity duration-300" />
                </div>
              );
            })}
          </div>

          {/* Navigation Dots */}
          <div className={`flex justify-center mt-6 md:mt-8 gap-2 md:gap-3 transition-all duration-800 delay-500 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
          }`}>
            {certificates.slice(0, isMobile ? 8 : certificates.length).map((_, i) => (
              <div
                key={i}
                className={`${isMobile ? 'w-1.5 h-1.5' : 'w-2 h-2'} rounded-full bg-slate-400/30 hover:bg-sky-500/50 transition-all duration-300 cursor-pointer hover:scale-125`}
                onClick={() => {
                  const container = scrollRef.current;
                  if (container) {
                    const cardWidth = isMobile ? 280 : 320;
                    const gap = isMobile ? 16 : 24;
                    const scrollPosition = i * (cardWidth + gap);
                    container.scrollTo({ left: scrollPosition, behavior: 'smooth' });
                  }
                }}
              />
            ))}
          </div>
        </div>       
      </div>

      <style jsx>{`
        @keyframes shimmer {
          0% { transform: translateX(-100%) skewX(-12deg); }
          100% { transform: translateX(200%) skewX(-12deg); }
        }
        
        .animate-shimmer {
          animation: shimmer 1.5s ease-out;
        }
        
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </section>
  );
};