import { useState, useEffect, useRef } from "react";
import { Globe, Smartphone, Paintbrush, Settings } from "lucide-react";

const skills = [
  {
    name: "HTML/CSS",
    level: 20,
    category: "web",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg"
  },
  {
    name: "JavaScript",
    level: 10,
    category: "web",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg"
  },
  {
    name: "React",
    level: 10,
    category: "web",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg"
  },
  {
    name: "Tailwind CSS",
    level: 15,
    category: "web",
    logo: "https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/tailwindcss.svg"
  },
  {
    name: "React Native",
    level: 15,
    category: "mobile",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg"
  },
  {
    name: "Figma",
    level: 75,
    category: "uiux",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg"
  },
  {
    name: "Prototyping",
    level: 75,
    category: "uiux",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg"
  },
  {
    name: "User Research",
    level: 55,
    category: "uiux",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg"
  },
  {
    name: "GitHub",
    level: 50,
    category: "tools",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg"
  },
  {
    name: "VS Code",
    level: 15,
    category: "tools",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg"
  },
];

const categories = [
  { key: "all", label: "All", icon: Globe },
  { key: "web", label: "Web", icon: Globe },
  { key: "mobile", label: "Mobile", icon: Smartphone },
  { key: "uiux", label: "UI/UX", icon: Paintbrush },
  { key: "tools", label: "Tools", icon: Settings },
];

export const SkillsSection = () => {
  const [activeCategory, setActiveCategory] = useState("all");
  const [isVisible, setIsVisible] = useState(false);
  const [visibleItems, setVisibleItems] = useState(new Set());
  const sectionRef = useRef(null);
  const skillRefs = useRef([]);

  // Intersection Observer for scroll animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.target === sectionRef.current && entry.isIntersecting) {
            setIsVisible(true);
          }

          // Handle individual skill items
          const skillIndex = skillRefs.current.indexOf(entry.target);
          if (skillIndex !== -1 && entry.isIntersecting) {
            setVisibleItems(prev => new Set([...prev, skillIndex]));
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: "-50px"
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    skillRefs.current.forEach(ref => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    setVisibleItems(new Set());
    
    setTimeout(() => {
      skillRefs.current.forEach((ref, index) => {
        if (ref) {
          const observer = new IntersectionObserver(
            (entries) => {
              entries.forEach((entry) => {
                if (entry.isIntersecting) {
                  setTimeout(() => {
                    setVisibleItems(prev => new Set([...prev, index]));
                  }, index * 100);
                }
              });
            },
            { threshold: 0.1 }
          );
          observer.observe(ref);
        }
      });
    }, 50);
  }, [activeCategory]);

  const filteredSkills = skills.filter(
    (skill) => activeCategory === "all" || skill.category === activeCategory
  );

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="py-20 px-4 bg-gray-50"
    >
      <div className="container mx-auto max-w-5xl">
        {/* Header */}
        <div className={`text-center mb-16 transition-all duration-800 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">
            My{" "}
            <span className="bg-gradient-to-r from-blue-500 to-blue-700 bg-clip-text text-transparent">
              Skills
            </span>
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Technologies and tools I work with
          </p>
        </div>

        {/* Category Filter */}
        <div className={`flex flex-wrap justify-center gap-3 mb-12 transition-all duration-800 delay-200 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}>
          {categories.map((category) => {
            const IconComponent = category.icon;
            return (
              <button
                key={category.key}
                onClick={() => setActiveCategory(category.key)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all duration-300 font-medium ${
                  activeCategory === category.key
                    ? "bg-blue-500 text-white shadow-lg"
                    : "bg-white text-gray-600 hover:bg-gray-100 border border-gray-200"
                }`}
              >
                <IconComponent size={18} />
                <span>{category.label}</span>
              </button>
            );
          })}
        </div>

        {/* Skills Grid - Logo Only */}
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-8 md:gap-12 justify-items-center">
          {filteredSkills.map((skill, index) => {
            const isItemVisible = visibleItems.has(index);

            return (
              <div
                key={`${skill.name}-${activeCategory}`}
                ref={el => skillRefs.current[index] = el}
                className={`group cursor-pointer transition-all duration-700 hover:scale-110 ${
                  isItemVisible
                    ? "opacity-100 translate-y-0 scale-100"
                    : "opacity-0 translate-y-8 scale-95"
                }`}
                style={{
                  transitionDelay: isItemVisible ? `${index * 100}ms` : "0ms"
                }}
                title={skill.name}
              >
                {/* Logo Container */}
                <div className="flex items-center justify-center w-16 h-16 md:w-20 md:h-20 bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 group-hover:bg-gray-50">
                  <img
                    src={skill.logo}
                    alt={`${skill.name} logo`}
                    className="w-10 h-10 md:w-12 md:h-12 object-contain filter grayscale hover:grayscale-0 transition-all duration-300"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.nextSibling.style.display = 'flex';
                    }}
                  />
                  {/* Fallback */}
                  <div className="hidden w-10 h-10 md:w-12 md:h-12 bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg items-center justify-center">
                    <span className="text-white font-bold text-lg md:text-xl">
                      {skill.name.charAt(0)}
                    </span>
                  </div>
                </div>

                {/* Skill Name - Always visible */}
                <div className="mt-3">
                  <p className="text-sm font-medium text-gray-700 text-center">
                    {skill.name}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Empty state */}
        {filteredSkills.length === 0 && (
          <div className="text-center py-16">
            <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gray-100 flex items-center justify-center">
              <Settings size={32} className="text-gray-400" />
            </div>
            <p className="text-gray-500">No skills found in this category.</p>
          </div>
        )}
      </div>
    </section>
  );
}