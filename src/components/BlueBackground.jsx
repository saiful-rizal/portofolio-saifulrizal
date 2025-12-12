import React from 'react';

export const BlueBackground = () => {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* Base gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-100 via-blue-50 to-white transition-all duration-1000 ease-in-out"></div>

      {/* Animated wave layers */}
      <div className="absolute inset-0">
        {/* Wave 1 */}
        <div className="absolute -top-20 left-0 w-full h-full opacity-60 animate-[waveFloat1_8s_ease-in-out_infinite] will-change-transform">
          <svg className="w-full h-full drop-shadow-md blur-sm" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice">
            <defs>
              <linearGradient id="wave1" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#dbeafe" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#bfdbfe" stopOpacity="0.4" />
              </linearGradient>
            </defs>
            <path 
              fill="url(#wave1)"
              d="M0,100 C200,50 400,150 600,80 C700,50 800,100 800,100 L800,0 L0,0 Z"
            />
          </svg>
        </div>

        {/* Wave 2 */}
        <div className="absolute -top-10 left-0 w-full h-full opacity-40 animate-[waveFloat2_10s_ease-in-out_infinite] will-change-transform">
          <svg className="w-full h-full drop-shadow-md" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice">
            <defs>
              <linearGradient id="wave2" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#93c5fd" stopOpacity="0.6" />
                <stop offset="100%" stopColor="#60a5fa" stopOpacity="0.3" />
              </linearGradient>
            </defs>
            <path 
              fill="url(#wave2)"
              d="M0,150 C150,100 350,200 550,120 C650,80 750,130 800,110 L800,0 L0,0 Z"
            />
          </svg>
        </div>

        {/* Decorative bubble example */}
        <div
          className="absolute bg-blue-300 rounded-full opacity-30 animate-[bubbleFloat_5s_ease-in-out_infinite] will-change-transform hidden md:block"
          style={{ top: '25vh', left: '25vw', width: '1.5vw', height: '1.5vw' }}
        ></div>
        <div
          className="absolute bg-blue-400 rounded-full opacity-50 animate-[bubbleDrift_6s_ease-in-out_infinite] will-change-transform hidden md:block"
          style={{ top: '60vh', right: '20vw', width: '1vw', height: '1vw' }}
        ></div>

        {/* Floating particle example */}
        <div
          className="absolute bg-blue-500 rounded-full opacity-50 animate-[particleFloat_7s_linear_infinite] will-change-transform hidden md:block"
          style={{ top: '10vh', left: '10vw', width: '0.5vw', height: '0.5vw' }}
        ></div>
      </div>

      {/* Optional light overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-blue-50/20 via-transparent to-blue-100/10 animate-pulse" style={{ animationDuration: '6s' }}></div>

      <style jsx>{`
        @keyframes waveFloat1 {
          0%, 100% { transform: translateY(0) translateX(0) scale(1); }
          25% { transform: translateY(-15px) translateX(8px) scale(1.02); }
          50% { transform: translateY(-8px) translateX(-12px) scale(0.98); }
          75% { transform: translateY(-20px) translateX(5px) scale(1.01); }
        }

        @keyframes waveFloat2 {
          0%, 100% { transform: translateY(0) translateX(0) scale(1) rotate(0deg); }
          33% { transform: translateY(-12px) translateX(-8px) scale(1.03) rotate(0.5deg); }
          66% { transform: translateY(-18px) translateX(10px) scale(0.97) rotate(-0.5deg); }
        }

        @keyframes bubbleFloat {
          0%, 100% { transform: translateY(0) scale(1); opacity: 0.4; }
          50% { transform: translateY(-35px) scale(1.1); opacity: 0.6; }
        }

        @keyframes bubbleDrift {
          0%, 100% { transform: translateY(0) scale(1) rotate(0deg); }
          33% { transform: translateY(-25px) translateX(-10px) scale(1.2) rotate(5deg); }
          66% { transform: translateY(-45px) translateX(15px) scale(0.8) rotate(-5deg); }
        }

        @keyframes particleFloat {
          0%, 100% { transform: translateY(0px); opacity: 0.6; }
          50% { transform: translateY(-40px); opacity: 0.2; }
        }
      `}</style>
    </div>
  );
};
