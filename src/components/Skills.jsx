import { useEffect, useState } from "react";

export default function Skills() {
  const skills = [
    { name: "HTML", level: 72, category: "Frontend", icon: "/images/2.jpg" },
    { name: "CSS", level: 70, category: "Frontend", icon: "/images/3.jpg" },
    { name: "JavaScript", level: 68, category: "Frontend", icon: "/images/7.jpg" },
    { name: "React", level: 65, category: "Frontend", icon: "/images/6.jpg" },
    { name: "Tailwind CSS", level: 60, category: "Frontend", icon: "/images/4.jpg" },
    { name: "Node.js", level: 55, category: "Backend", icon: "/images/5.jpg" },
  ];

  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const skillsSection = document.getElementById("skills");
      if (skillsSection) {
        const rect = skillsSection.getBoundingClientRect();
        if (rect.top < window.innerHeight - 100) {
          setVisible(true);
        }
      }
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section id="skills" className="bg-gray-900 py-20 px-4">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold text-cyan-400 mb-10 text-center">
          Skills
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          {skills.map((skill, i) => (
            <div
              key={i}
              className="p-6 rounded-lg bg-gray-800 border border-transparent hover:border-cyan-400 shadow-lg hover:shadow-cyan-500/40 transition-transform duration-300 transform hover:scale-105 animate-fadeIn"
              style={{ animationDelay: `${i * 0.15}s` }}
            >
              {/* Skill header with icon */}
              <div className="flex items-center gap-4 mb-3">
                <img
                  src={skill.icon}
                  alt={skill.name}
                  className="w-10 h-10 object-contain rounded-md"
                />
                <div>
                  <p className="text-gray-300 font-semibold text-lg">{skill.name}</p>
                  <span className="text-xs bg-cyan-500/20 text-cyan-300 px-2 py-0.5 rounded-full">
                    {skill.category}
                  </span>
                </div>
              </div>

              {/* Progress bar */}
              <div className="w-full bg-gray-700 rounded-full h-2 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-cyan-400 to-blue-500 h-2 rounded-full transition-all duration-1000"
                  style={{
                    width: visible ? `${skill.level}%` : "0%",
                  }}
                ></div>
              </div>

              {/* Percentage */}
              <p className="text-xs text-gray-400 mt-1">
                {visible ? `${skill.level}%` : "0%"}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
