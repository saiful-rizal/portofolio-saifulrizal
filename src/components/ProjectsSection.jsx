import { ArrowRight, ExternalLink, Github, FolderOpen } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const projects = [
  {
    id: 1,
    title: "Smart Abssensi Digital Berbasis Sistem Tertanam ",
    description: "Project Uji Kompetensi Keahlian Teknik Elektronika industri SMKN 3 Bondowoso",
    image: "/projects/project1.png",
    tags: ["IoT", "Arduino Nano"],
    demoUrl: "#",
    githubUrl: "#",
  },
  {
    id: 2,
    title: "UI & UX Aplikasi Mobile Go Traveler",
    description: "Interactive analytics dashboard with data visualization and filtering capabilities.",
    image: "public/projects/mockuuups.jpeg",
    tags: ["TypeScript", "D3.js", "Next.js"],
    demoUrl: "#",
    githubUrl: "#",
  },
];

// Custom hook untuk scroll animation
const useScrollAnimation = (threshold = 0.1, rootMargin = '0px 0px -50px 0px') => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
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

  return [ref, isVisible];
};

// Component untuk animasi individual project card
const AnimatedProjectCard = ({ project, delay = 0 }) => {
  const [ref, isVisible] = useScrollAnimation(0.1, '0px 0px -100px 0px');

  return (
    <div
      ref={ref}
      className={`group relative bg-gradient-to-br from-white/80 to-sky-50/80 backdrop-blur-sm border border-sky-200/50 rounded-xl sm:rounded-2xl overflow-hidden cursor-pointer transition-all duration-700 ease-out ${
        isVisible 
          ? 'opacity-100 translate-y-0 scale-100' 
          : 'opacity-0 translate-y-8 scale-95'
      } hover:scale-[1.02] hover:shadow-2xl hover:shadow-sky-200/30`}
      style={{ 
        transitionDelay: isVisible ? `${delay}ms` : '0ms'
      }}
    >
      {/* Image Container */}
      <div className="relative h-40 sm:h-48 lg:h-52 overflow-hidden bg-gradient-to-br from-sky-100/50 to-blue-50/30">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          loading="lazy"
          onError={(e) => {
            e.target.src = `data:image/svg+xml;base64,${btoa(`
              <svg width="320" height="192" xmlns="http://www.w3.org/2000/svg">
                <rect width="320" height="192" fill="#f1f5f9"/>
                <text x="160" y="96" text-anchor="middle" dy=".3em" fill="#64748b" font-family="Arial, sans-serif" font-size="14">Project Image</text>
              </svg>
            `)}`;
          }}
        />
        
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-sky-900/40 via-sky-900/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {/* Hover Actions */}
        <div className="absolute inset-0 flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-all duration-300">
          <a
            href={project.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center w-10 h-10 bg-white/90 hover:bg-white rounded-full transition-all duration-300 hover:scale-110 shadow-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <ExternalLink className="w-5 h-5 text-sky-600" />
          </a>
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center w-10 h-10 bg-white/90 hover:bg-white rounded-full transition-all duration-300 hover:scale-110 shadow-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <Github className="w-5 h-5 text-sky-600" />
          </a>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 sm:p-5 lg:p-6">
        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-3 sm:mb-4">
          {project.tags.map((tag, index) => (
            <span 
              key={index}
              className="px-2 py-1 text-xs font-medium border border-sky-200 rounded-full bg-sky-50/80 text-sky-700 transition-colors duration-300 hover:bg-sky-100 hover:text-sky-800 hover:border-sky-300"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Title & Description */}
        <div className="space-y-2 sm:space-y-3">
          <h3 className="text-lg sm:text-xl font-bold leading-tight text-slate-800 group-hover:text-sky-700 transition-colors duration-300 line-clamp-2">
            {project.title}
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-3">
            {project.description}
          </p>
        </div>

        {/* Mobile Actions (visible on mobile, hidden on hover-capable devices) */}
        <div className="flex justify-between items-center mt-4 sm:mt-5 sm:hidden">
          <div className="flex space-x-3">
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-600 hover:text-sky-600 transition-colors duration-300"
            >
              <ExternalLink className="w-5 h-5" />
            </a>
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-600 hover:text-sky-600 transition-colors duration-300"
            >
              <Github className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>

      {/* Hover Glow Effect */}
      <div className="absolute inset-0 rounded-xl sm:rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
        <div className="absolute inset-0 rounded-xl sm:rounded-2xl bg-gradient-to-r from-sky-100/20 via-transparent to-blue-100/20" />
      </div>
    </div>
  );
};

export const ProjectsSection = () => {
  const [headerRef, headerVisible] = useScrollAnimation(0.2, '0px 0px -50px 0px');
  const [ctaRef, ctaVisible] = useScrollAnimation(0.2, '0px 0px -50px 0px');

  return (
    <section id="projects" className="py-12 sm:py-16 lg:py-24 px-4 sm:px-6 lg:px-8 xl:px-12 relative overflow-hidden">
      <div className="container mx-auto max-w-7xl relative z-10">
        {/* Header */}
        <div 
          ref={headerRef}
          className={`text-center mb-12 sm:mb-16 transition-all duration-1000 ease-out ${
            headerVisible 
              ? 'opacity-100 translate-y-0' 
              : 'opacity-0 translate-y-12'
          }`}
        >
          <div className="inline-flex items-center gap-2 sm:gap-3 px-3 sm:px-4 py-2 bg-sky-100/80 border border-sky-200/50 rounded-full mb-4 sm:mb-6">
            <FolderOpen className="w-4 h-4 sm:w-5 sm:h-5 text-sky-600" />
            <span className="text-xs sm:text-sm font-medium text-sky-700">Portfolio</span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl font-bold mb-4 sm:mb-6 text-slate-800 px-4 leading-tight">
            Featured{" "}
            <span className="relative">
              <span className="bg-gradient-to-r from-sky-500 via-blue-500 to-cyan-500 bg-clip-text text-transparent animate-gradient-x">
                Projects
              </span>
              {/* Underline animation */}
              <div className={`absolute -bottom-2 left-0 h-1 bg-gradient-to-r from-sky-400 to-blue-500 rounded-full transition-all duration-1000 ${headerVisible ? 'w-full' : 'w-0'}`} 
                   style={{ transitionDelay: '500ms' }} />
            </span>
          </h2>

          <p className="text-sm sm:text-base lg:text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed px-4">
            Here are some of my recent projects. Each project was carefully crafted with attention to detail, 
            performance, and user experience.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="relative">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
            {projects.map((project, index) => (
              <AnimatedProjectCard 
                key={project.id} 
                project={project} 
                delay={index * 100} 
              />
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div 
          ref={ctaRef}
          className={`text-center mt-12 sm:mt-16 lg:mt-20 transition-all duration-1000 ease-out ${
            ctaVisible 
              ? 'opacity-100 translate-y-0' 
              : 'opacity-0 translate-y-8'
          }`}
          style={{ 
            transitionDelay: ctaVisible ? '200ms' : '0ms'
          }}
        >
          <div className="inline-flex flex-col sm:flex-row items-center gap-4">
            <p className="text-sm text-slate-600">
              Want to see more of my work?
            </p>
            <a
              href="https://github.com/Hai-Saiful-Rizal"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-sky-500 via-blue-500 to-cyan-500 text-white font-medium rounded-full transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-sky-200/50 relative overflow-hidden"
            >
              <span className="relative z-10 flex items-center gap-2">
                Check My Github 
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
            </a>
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
        
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        
        .line-clamp-3 {
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </section>
  );
};