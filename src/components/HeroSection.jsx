import React, { useState, useEffect } from "react";
import { ArrowDown, Sparkles } from "lucide-react";

export const HeroSection = () => {
  const [swap, setSwap] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const interval = setInterval(() => {
      setSwap((prev) => !prev);
    }, 2500);
    
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <>
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-6px); }
        }
        
        @keyframes pulse-glow {
          0%, 100% { box-shadow: 0 0 15px rgba(59, 130, 246, 0.2); }
          50% { box-shadow: 0 0 25px rgba(59, 130, 246, 0.4); }
        }
        
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-float {
          animation: float 2.5s ease-in-out infinite;
        }
        
        .animate-pulse-glow {
          animation: pulse-glow 2.5s ease-in-out infinite;
        }

        .animate-fade-in-up {
          animation: fade-in-up 0.6s ease-out forwards;
        }

        .animate-delay-200 { animation-delay: 0.2s; opacity: 0; }
        .animate-delay-400 { animation-delay: 0.4s; opacity: 0; }
        .animate-delay-600 { animation-delay: 0.6s; opacity: 0; }

        .text-primary {
          color: #3b82f6;
        }

        .bg-primary {
          background-color: #3b82f6;
        }

        .text-primary-foreground {
          color: white;
        }

        .text-muted-foreground {
          color: #6b7280;
        }

        .from-primary {
          --tw-gradient-from: #3b82f6;
        }

        .to-secondary {
          --tw-gradient-to: #06b6d4;
        }

        /* Responsive Typography */
        @media (max-width: 640px) {
          .hero-title {
            font-size: 2rem;
            line-height: 1.1;
          }
          .hero-subtitle {
            font-size: 1.125rem;
          }
          .hero-description {
            font-size: 1rem;
            line-height: 1.6;
          }
          .hero-button {
            font-size: 1rem;
            padding: 0.75rem 1.5rem;
          }
        }

        @media (min-width: 641px) and (max-width: 768px) {
          .hero-title {
            font-size: 2.5rem;
            line-height: 1.1;
          }
          .hero-subtitle {
            font-size: 1.25rem;
          }
          .hero-description {
            font-size: 1.125rem;
            line-height: 1.6;
          }
          .hero-button {
            font-size: 1.125rem;
            padding: 0.875rem 1.75rem;
          }
        }

        @media (min-width: 769px) and (max-width: 1024px) {
          .hero-title {
            font-size: 3rem;
            line-height: 1.1;
          }
          .hero-subtitle {
            font-size: 1.375rem;
          }
          .hero-description {
            font-size: 1.125rem;
            line-height: 1.6;
          }
          .hero-button {
            font-size: 1.125rem;
            padding: 1rem 2rem;
          }
        }

        @media (min-width: 1025px) {
          .hero-title {
            font-size: 3.75rem;
            line-height: 1.1;
          }
          .hero-subtitle {
            font-size: 1.5rem;
          }
          .hero-description {
            font-size: 1.25rem;
            line-height: 1.6;
          }
          .hero-button {
            font-size: 1.125rem;
            padding: 1rem 2rem;
          }
        }

        /* Mobile optimizations */
        @media (max-width: 640px) {
          .hero-container {
            padding: 1rem;
          }
          .hero-spacing {
            gap: 1.5rem;
          }
          .mouse-follow {
            display: none;
          }
        }

        @media (min-width: 641px) {
          .hero-container {
            padding: 1rem;
          }
          .hero-spacing {
            gap: 1.75rem;
          }
        }
      `}</style>

      <section
        id="hero"
        className="relative min-h-screen flex flex-col items-center justify-center hero-container"
      >
        <div className="container max-w-4xl mx-auto text-center z-10">
          <div className="hero-spacing flex flex-col items-center">
                
            {/* Main Heading - Fully Responsive */}
            <div className="animate-fade-in-up animate-delay-200">
              <h1 className="hero-title font-bold tracking-tight">
                <span 
                  className={`inline-block mr-1 sm:mr-2 transition-all duration-300 ${
                    swap ? 'opacity-100' : 'opacity-90'
                  }`}
                >
                  {swap ? "Hello" : "Hi, I'm"}
                </span>
                <span className="text-blue-600">Saiful</span>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-cyan-500 ml-1 sm:ml-2">
                  Rizal
                </span>
              </h1>
            </div>

            {/* Subtitle - Fully Responsive */}
            <div className="animate-fade-in-up animate-delay-400">
              <p className="hero-subtitle font-bold text-blue-600/80 text-center">
                FrontEnd & UI / UX Developer
              </p>
            </div>

            {/* Description - Fully Responsive */}
            <div className="animate-fade-in-up animate-delay-600">
              <p className="hero-description text-muted-foreground max-w-2xl mx-auto text-center px-4 sm:px-0">
                Creating adaptive and engaging digital experiences across multiple platforms 
                with modern technologies and innovative solutions.
              </p>
            </div>

            {/* Call to Action Button - Fully Responsive */}
            <div className="pt-3 sm:pt-5 animate-fade-in-up animate-delay-600">
              <a 
                href="#projects" 
                className="hero-button inline-block bg-blue-600 text-white rounded-full font-medium transition-all duration-300 hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-500/25 hover:scale-105 active:scale-95"
              >
                View My Work
              </a>
            </div>
          </div>
        </div>

        {/* Interactive Mouse Follow Effect - Hidden on Mobile */}
        <div 
          className="mouse-follow absolute w-60 sm:w-80 h-60 sm:h-80 rounded-full bg-blue-500/3 blur-2xl pointer-events-none transition-all duration-700"
          style={{
            left: mousePosition.x - (window.innerWidth < 640 ? 120 : 160),
            top: mousePosition.y - (window.innerWidth < 640 ? 120 : 160),
          }}
        ></div>
      </section>
    </>
  );
};