import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const Skills = () => {
  const sectionRef = useRef(null);
  const categoryRef = useRef([]);

  useGSAP(() => {
    // Animation for the main section
    gsap.fromTo(
      sectionRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 1.5 }
    );

    // Animations for each category
    categoryRef.current.forEach((category, index) => {
      gsap.fromTo(
        category,
        {
          y: 50,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          delay: 0.2 * index,
          scrollTrigger: {
            trigger: category,
            start: "top bottom-=100",
          },
        }
      );
    });
  }, []);

  const skillCategories = [
    {
      title: "Programming Languages",
      skills: ["Python", "Java", "C#", "JavaScript", "PHP", "ReactJs"],
      icon: "💻"
    },
    {
      title: "Databases",
      skills: ["MySQL", "MongoDB"],
      icon: "🗄️"
    },
    {
      title: "Web Development",
      skills: ["Wordpress", "SEO"],
      icon: "🌐"
    },
    {
      title: "Version Control",
      skills: ["Git", "Github"],
      icon: "📦"
    },
    {
      title: "Data Science & Analytics",
      skills: ["Numpy", "Pandas", "Excel", "Tableau", "R", "PowerBI"],
      icon: "📊"
    },
    {
      title: "Cloud Platforms",
      skills: ["GCloud Platform", "AWS", "MS Azure"],
      icon: "☁️"
    },
    {
      title: "Project Management",
      skills: ["Agile", "Scrum"],
      icon: "📋"
    },
    {
      title: "Technical Skills",
      skills: [
        "Leadership & Teamwork",
        "Financial Management",
        "Communication",
        "Creativity",
        "Adaptability",
        "Attention to Detail",
        "Time Management",
        "Problem-Solving",
        "Learner"
      ],
      icon: "🎯"
    },
    {
      title: "Development Tools",
      skills: [
        "Visual Studio Code",
        "IntelliJ IDEA",
        "R Studio",
        "Matlab",
        "Jupyter Notebook"
      ],
      icon: "🛠️"
    }
  ];

  return (
    <section id="skills" ref={sectionRef} className="py-20 px-4 md:px-20">
      <h2 className="text-4xl font-bold mb-12 text-center">Core Competencies</h2>
      
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              ref={el => categoryRef.current[index] = el}
              className="bg-white/5 backdrop-blur-sm rounded-lg p-6 hover:bg-white/10 transition-all duration-300"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="text-2xl">{category.icon}</span>
                <h3 className="text-xl font-semibold">{category.title}</h3>
              </div>
              
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <span
                    key={skillIndex}
                    className="px-3 py-1 bg-white/10 rounded-full text-sm hover:bg-white/20 transition-colors duration-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills; 