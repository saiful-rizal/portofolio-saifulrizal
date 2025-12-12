import {
  Mail,
  MapPin,
  Phone,
  MessageCircle,
  Globe
} from "lucide-react";
import { useState, useEffect, useRef } from "react";

const contactInfo = [
  {
    icon: Mail,
    title: "Email",
    value: "syaifulrizal230206@gmail.com",
    href: "mailto:syaifulrizal230206@gmail.com",
    description: "Drop me a line anytime"
  },
  {
    icon: Phone,
    title: "Phone",
    value: "+6282225675196",
    href: "tel:082225675196",
    description: "Let's have a chat"
  },
  {
    icon: MapPin,
    title: "Location",
    value: "Dabasah, Bondowoso, Jawa Timur",
    href: "#",
    description: "Based in Indonesia"
  }
];

export const ContactSection = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -100px 0px"
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      // Toast notification would go here
      setIsSubmitting(false);
    }, 1500);
  };

  return (
    <section 
      ref={sectionRef}
      id="contact" 
      className="py-16 md:py-24 px-4 relative overflow-hidden"
    >
      <div className="container mx-auto max-w-6xl relative z-10">
        {/* Header */}
        <div 
          className={`text-center mb-12 md:mb-16 transition-all duration-1000 transform ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-slate-800">
            Contact{" "}
            <span className="relative">
              <span className="bg-gradient-to-r from-sky-500 via-blue-500 to-cyan-500 bg-clip-text text-transparent animate-gradient-x">
                Information
              </span>
              {/* Underline animation */}
              <div className={`absolute -bottom-2 left-0 h-1 bg-gradient-to-r from-sky-400 to-blue-500 rounded-full transition-all duration-1000 ${isVisible ? 'w-full' : 'w-0'}`} 
                   style={{ transitionDelay: '500ms' }} />
            </span>
          </h2>
          <p className="text-slate-600 text-lg max-w-2xl mx-auto leading-relaxed">
            Have a project in mind or would like to collaborate? Don't hesitate to contact me. I'm always open to discussing new opportunities.
          </p>
        </div>

        {/* Contact Information - Full Width Centered */}
        <div 
          className={`space-y-8 transition-all duration-1000 transform delay-200 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          
          {/* Contact Cards - 3 Column Grid */}
          <div className="grid md:grid-cols-3 gap-6 lg:gap-8 max-w-4xl mx-auto">
            {contactInfo.map((contact, index) => {
              const IconComponent = contact.icon;
              return (
                <div
                  key={contact.title}
                  className={`group relative bg-gradient-to-br from-white/90 to-sky-50/80 backdrop-blur-sm p-6 md:p-8 rounded-2xl border border-sky-200/50 shadow-lg hover:shadow-xl hover:shadow-sky-200/30 transition-all duration-500 hover:scale-105 hover:border-sky-300/70 text-center transform transition-all duration-700 ${
                    isVisible 
                      ? "opacity-100 translate-y-0" 
                      : "opacity-0 translate-y-4"
                  }`}
                  style={{ transitionDelay: `${300 + index * 100}ms` }}
                >
                  {/* Background gradient */}
                  <div className="absolute inset-0 bg-gradient-to-br from-sky-100/20 to-blue-100/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  <div className="relative z-10 space-y-4">
                    <div className="p-4 rounded-xl bg-sky-100/80 group-hover:bg-sky-200/80 transition-colors duration-300 inline-block border border-sky-200/50">
                      <IconComponent size={32} className="text-sky-600 group-hover:scale-110 transition-transform duration-300" />
                    </div>
                    
                    <div>
                      <h4 className="font-semibold text-xl text-slate-800 group-hover:text-sky-700 transition-colors duration-300 mb-2">
                        {contact.title}
                      </h4>
                      <p className="text-sm text-slate-600 mb-3">{contact.description}</p>
                      
                      {contact.href.startsWith('#') ? (
                        <span className="text-slate-700 text-sm break-all block">
                          {contact.value}
                        </span>
                      ) : (
                        <a
                          href={contact.href}
                          className="text-slate-700 hover:text-sky-600 transition-colors text-sm break-all inline-block hover:underline font-medium"
                        >
                          {contact.value}
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Hover effect overlay */}
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-sky-100/0 via-sky-100/20 to-sky-100/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  {/* Sparkle effect on hover */}
                  <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300 transform group-hover:rotate-180">
                    <div className="w-2 h-2 bg-sky-400 rounded-full animate-pulse"></div>
                  </div>
                </div>
              );
            })}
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
        
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(2rem);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes fadeInLeft {
          from {
            opacity: 0;
            transform: translateX(-2rem);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        @keyframes fadeInRight {
          from {
            opacity: 0;
            transform: translateX(2rem);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
      `}</style>
    </section>
  );
};