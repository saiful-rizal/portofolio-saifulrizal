import { useState, useEffect, useRef } from "react";
import { Briefcase, Code, User, Sparkles, ArrowRight } from "lucide-react";

// Custom hook untuk scroll animation dengan deteksi arah
const useBidirectionalScrollAnimation = (threshold = 0.1, rootMargin = '0px 0px -50px 0px') => {
  const [isVisible, setIsVisible] = useState(false);
  const [scrollDirection, setScrollDirection] = useState('down');
  const ref = useRef(null);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setScrollDirection(currentScrollY > lastScrollY.current ? 'down' : 'up');
      lastScrollY.current = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold, rootMargin }
    );

    const currentRef = ref.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, [threshold, rootMargin]);

  return [ref, isVisible, scrollDirection];
};

// Component untuk skill card dengan animasi bidirectional
const AnimatedSkillCard = ({ icon: Icon, title, description, delay = 0 }) => {
  const [ref, isVisible, scrollDirection] = useBidirectionalScrollAnimation(0.1, '0px 0px -100px 0px');
  const [isHovered, setIsHovered] = useState(false);

  // Tentukan animasi berdasarkan arah scroll
  const getAnimationClass = () => {
    if (!isVisible) {
      return scrollDirection === 'down' 
        ? 'opacity-0 translate-y-8 scale-95' 
        : 'opacity-0 -translate-y-8 scale-95';
    }
    return 'opacity-100 translate-y-0 scale-100';
  };

  return (
    <div
      ref={ref}
      className={`relative overflow-hidden p-6 bg-gradient-to-br from-sky-50/80 to-blue-100/60 backdrop-blur-lg border border-sky-200/40 rounded-2xl transition-all duration-700 ease-out cursor-pointer group ${getAnimationClass()}`}
      style={{ 
        transitionDelay: isVisible ? `${delay}ms` : '0ms'
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Animated background gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-sky-200/20 via-blue-200/20 to-cyan-200/20 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
      
      {/* Sparkle animation */}
      <div className={`absolute top-4 right-4 transition-all duration-300 ${isHovered ? 'opacity-100 rotate-180' : 'opacity-0 rotate-0'}`}>
        <Sparkles className="h-4 w-4 text-sky-400" />
      </div>

      <div className="relative flex items-start gap-4">
        <div className={`p-3 rounded-full bg-gradient-to-br from-sky-100 to-blue-200 border border-sky-200/50 transition-all duration-300 ${isHovered ? 'scale-110 shadow-lg shadow-sky-200/30' : 'scale-100'}`}>
          <Icon className="h-6 w-6 text-sky-600" />
        </div>
        <div className="text-left flex-1">
          <h4 className="font-semibold text-lg text-slate-800 mb-2 group-hover:text-sky-700 transition-colors duration-300">
            {title}
          </h4>
          <p className="text-slate-600 leading-relaxed">
            {description}
          </p>
        </div>
      </div>

      {/* Hover arrow */}
      <div className={`absolute bottom-4 right-4 transition-all duration-300 ${isHovered ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-2'}`}>
        <ArrowRight className="h-4 w-4 text-sky-500" />
      </div>
    </div>
  );
};

export const AboutSection = () => {
  const [showPopup, setShowPopup] = useState(false);
  const [headerRef, headerVisible, headerScrollDirection] = useBidirectionalScrollAnimation(0.2, '0px 0px -50px 0px');
  const [contentRef, contentVisible, contentScrollDirection] = useBidirectionalScrollAnimation(0.1, '0px 0px -100px 0px');
  const [skillsRef, skillsVisible, skillsScrollDirection] = useBidirectionalScrollAnimation(0.1, '0px 0px -100px 0px');

  const handleDownloadCV = (e) => {
    e.preventDefault();
    setShowPopup(true);
  };

  const handleClosePopup = () => {
    setShowPopup(false);
  };

  const skills = [
    {
      icon: Code,
      title: "Web Development",
      description: "Creating responsive websites and web applications with modern frameworks and cutting-edge technologies."
    },
    {
      icon: User,
      title: "UI/UX Design",
      description: "Designing intuitive user interfaces and seamless user experiences that delight users."
    },
    {
      icon: Briefcase,
      title: "Project Management",
      description: "Leading projects from conception to completion with agile methodologies and team collaboration."
    }
  ];

  // Function untuk menentukan kelas animasi berdasarkan arah scroll
  const getHeaderAnimationClass = () => {
    if (!headerVisible) {
      return headerScrollDirection === 'down' 
        ? 'opacity-0 translate-y-12 scale-95' 
        : 'opacity-0 -translate-y-12 scale-95';
    }
    return 'opacity-100 translate-y-0 scale-100';
  };

  const getContentAnimationClass = () => {
    if (!contentVisible) {
      return contentScrollDirection === 'down' 
        ? 'opacity-0 -translate-x-8 scale-95' 
        : 'opacity-0 translate-x-8 scale-95';
    }
    return 'opacity-100 translate-x-0 scale-100';
  };

  const getSkillsAnimationClass = () => {
    if (!skillsVisible) {
      return skillsScrollDirection === 'down' 
        ? 'opacity-0 translate-x-8 scale-95' 
        : 'opacity-0 -translate-x-8 scale-95';
    }
    return 'opacity-100 translate-x-0 scale-100';
  };

  return (
    <section 
      id="about" 
      className="py-6 sm:py-8 lg:py-10 px-4 sm:px-6 lg:px-8 xl:px-12 relative overflow-hidden"
    >
      <div className="container mx-auto max-w-5xl relative">

        {/* Header */}
        <div
          ref={headerRef}
          className={`text-center mb-8 sm:mb-12 transition-all duration-1000 ease-out ${getHeaderAnimationClass()}`}
        >
          <div className="relative inline-block">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6 text-slate-800">
              About{" "}
              <span className="relative">
                <span className="bg-gradient-to-r from-sky-500 via-blue-500 to-cyan-500 bg-clip-text text-transparent animate-gradient-x">
                  Me
                </span>
                {/* Underline animation */}
                <div className={`absolute -bottom-2 left-0 h-1 bg-gradient-to-r from-sky-400 to-blue-500 rounded-full transition-all duration-1000 ${headerVisible ? 'w-full' : 'w-0'}`} 
                     style={{ transitionDelay: '500ms' }} />
              </span>
            </h2>
            
            {/* Floating dots around title */}
            <div className="absolute -top-4 -left-4 w-2 h-2 bg-sky-400 rounded-full animate-bounce" style={{ animationDelay: '0s' }} />
            <div className="absolute -top-2 -right-6 w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '0.5s' }} />
            <div className="absolute -bottom-6 left-1/2 w-2.5 h-2.5 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '1s' }} />
          </div>
        </div>

        {/* Popup with enhanced animations */}
        <div
          className={`fixed inset-0 flex items-center justify-center z-50 bg-slate-900/40 backdrop-blur-sm transition-all duration-300 ${
            showPopup ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
          }`}
        >
          <div
            className={`bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl border border-sky-200/50 p-6 min-w-[300px] max-w-[90vw] text-center transform transition-all duration-500 ${
              showPopup ? 'scale-100 opacity-100 rotate-0' : 'scale-75 opacity-0 rotate-3'
            }`}
          >
            <div className="mb-5">
              <div className="w-16 h-16 bg-gradient-to-br from-sky-100 to-blue-200 rounded-full flex items-center justify-center mx-auto mb-3 animate-pulse">
                <Briefcase className="w-8 h-8 text-sky-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-2">CV Download</h3>
              <p className="text-sm text-slate-600">Sedang dalam proses pengembangan</p>
            </div>
            <button
              onClick={handleClosePopup}
              className="group px-6 py-2.5 rounded-full bg-gradient-to-r from-sky-500 to-blue-500 text-white hover:from-sky-600 hover:to-blue-600 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-sky-200/50 font-medium relative overflow-hidden text-sm"
            >
              <span className="relative z-10">Tutup</span>
              <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Content */}
          <div 
            ref={contentRef}
            className={`space-y-6 transition-all duration-1000 ease-out text-center ${getContentAnimationClass()}`}
          >
            {/* Profile Photo */}
            <div className="flex justify-center mb-8">
              <div className="relative group">
                {/* Photo container with gradient border */}
                <div className="relative w-32 h-32 sm:w-40 sm:h-40 rounded-full p-1 bg-gradient-to-r from-sky-400 via-blue-500 to-cyan-500 animate-gradient-x">
                  <div className="w-full h-full rounded-full bg-white flex items-center justify-center relative overflow-hidden">
                    {/* Actual photo inside the circle */}
                    <img 
                      src="public/projects/IMG_4673.jpg" 
                      alt="Profile" 
                      className="w-full h-full object-cover rounded-full transition-transform duration-300 group-hover:scale-110"
                    />
                    
                    {/* Overlay effect on hover */}
                    <div className="absolute inset-0 bg-gradient-to-t from-sky-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full" />
                  </div>
                </div>
                
                {/* Floating elements around photo */}
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-gradient-to-r from-sky-400 to-blue-500 rounded-full flex items-center justify-center animate-bounce" style={{ animationDelay: '0s' }}>
                  <Code className="w-3 h-3 text-white" />
                </div>
                <div className="absolute -bottom-1 -left-2 w-5 h-5 bg-gradient-to-r from-blue-400 to-cyan-500 rounded-full flex items-center justify-center animate-bounce" style={{ animationDelay: '0.5s' }}>
                  <Sparkles className="w-2.5 h-2.5 text-white" />
                </div>
                <div className="absolute top-1/2 -right-4 w-4 h-4 bg-gradient-to-r from-cyan-400 to-sky-500 rounded-full animate-pulse" />
              </div>
            </div>

            <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold leading-tight text-slate-800 text-center">
              Passionate{" "}
              <span className="relative">
                <span className="bg-gradient-to-r from-sky-600 to-blue-600 bg-clip-text text-transparent">
                  Web Developer
                </span>
              </span>{" "}
              & Tech Creator
            </h3>
            
            {/* Main Description */}
            <div className="mb-8">
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl mx-auto">
                I'm passionate about creating elegant solutions to complex
                problems, and I'm constantly learning new technologies and
                techniques to stay at the forefront of the ever-evolving web
                landscape.
              </p>
            </div>
            
            <div 
              className={`flex flex-col sm:flex-row gap-4 pt-6 justify-center transition-all duration-1000 ease-out ${
                contentVisible 
                  ? 'opacity-100 translate-y-0' 
                  : contentScrollDirection === 'down' 
                    ? 'opacity-0 translate-y-4' 
                    : 'opacity-0 -translate-y-4'
              }`}
              style={{ 
                transitionDelay: contentVisible ? '300ms' : '0ms'
              }}
            >
              <a 
                href="#contact" 
                className="group inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-sky-500 via-blue-500 to-cyan-500 text-white font-medium rounded-full transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-sky-200/50 relative overflow-hidden"
              >
                <span className="relative z-10">Get In Touch</span>
                <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
              </a>

              <button
                onClick={handleDownloadCV}
                className="group inline-flex items-center justify-center px-8 py-4 rounded-full border-2 border-sky-300 text-sky-600 bg-sky-50/50 hover:bg-sky-100/80 hover:border-sky-400 hover:text-sky-700 transition-all duration-300 hover:scale-105 font-medium relative overflow-hidden"
              >
                <span className="relative z-10">Download CV</span>
                <div className="absolute inset-0 bg-gradient-to-r from-sky-100/50 to-transparent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
              </button>
            </div>
          </div>

          {/* Right Content - Skills */}
          <div 
            ref={skillsRef}
            className={`grid grid-cols-1 gap-4 sm:gap-6 transition-all duration-1000 ease-out ${getSkillsAnimationClass()}`}
            style={{ 
              transitionDelay: skillsVisible ? '200ms' : '0ms'
            }}
          >
            {skills.map((skill, index) => (
              <AnimatedSkillCard
                key={skill.title}
                icon={skill.icon}
                title={skill.title}
                description={skill.description}
                delay={index * 150}
              />
            ))}
          </div>
        </div>

      </div>

      {/* Custom styles */}
      <style jsx>{`
        @keyframes gradient-x {
          0%, 100% {
            background-size: 200% 200%;
            background-position: left center;
          }
          50% {
            background-size: 200% 200%;
            background-position: right center;
          }
        }
        
        .animate-gradient-x {
          background-size: 200% 200%;
          animation: gradient-x 3s ease infinite;
        }
      `}</style>
    </section>
  );
};