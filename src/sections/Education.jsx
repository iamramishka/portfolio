import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const Education = () => {
  const sectionRef = useRef(null);
  const educationRef = useRef([]);

  useGSAP(() => {
    // Animation for the main section
    gsap.fromTo(
      sectionRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 1.5 }
    );

    // Animations for each education item
    educationRef.current.forEach((item, index) => {
      gsap.fromTo(
        item,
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
            trigger: item,
            start: "top bottom-=100",
          },
        }
      );
    });
  }, []);

  const educationHistory = [
    {
      degree: "BSc (Hons) in Computer Science and Technology",
      status: "Undergraduate",
      institution: "Sabaragamuwa University of Sri Lanka",
      location: "Belihuloya, Sri Lanka",
      period: "2021 - 2025 (Expected)",
      description: "Currently pursuing a Bachelor's degree in Computer Science and Technology, focusing on software development, data structures, algorithms, and computer systems."
    },
    {
      degree: "Diploma in Software Engineering",
      institution: "Esoft Metro Campus",
      location: "Matara, Sri Lanka",
      period: "2019 - 2020",
      description: "Completed a comprehensive diploma program covering software development fundamentals, programming languages, and software engineering practices."
    },
    {
      degree: "High School Education",
      institution: "St. Thomas College",
      location: "Matara, Sri Lanka",
      period: "2015 - 2018",
      description: "Completed secondary education with a focus on science and mathematics."
    }
  ];

  return (
    <section id="education" ref={sectionRef} className="py-20 px-4 md:px-20">
      <h2 className="text-4xl font-bold mb-12 text-center">Education</h2>
      
      <div className="max-w-4xl mx-auto">
        {educationHistory.map((education, index) => (
          <div
            key={index}
            ref={el => educationRef.current[index] = el}
            className="mb-12 relative"
          >
            {/* Timeline line */}
            {index !== educationHistory.length - 1 && (
              <div className="absolute left-6 top-16 bottom-0 w-0.5 bg-white/20" />
            )}
            
            <div className="flex items-start gap-6">
              {/* Timeline dot */}
              <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0">
                <div className="w-4 h-4 rounded-full bg-white" />
              </div>
              
              <div className="flex-1">
                <div className="bg-white/5 backdrop-blur-sm rounded-lg p-6 hover:bg-white/10 transition-all duration-300">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-3">
                    <h3 className="text-xl font-semibold">{education.degree}</h3>
                    <span className="text-white/70 text-sm">{education.period}</span>
                  </div>
                  
                  <div className="flex flex-col md:flex-row md:items-center gap-2 mb-4">
                    <p className="text-white/90">{education.institution}</p>
                    <span className="hidden md:inline text-white/50">•</span>
                    <p className="text-white/70">{education.location}</p>
                  </div>
                  
                  {education.status && (
                    <span className="inline-block px-3 py-1 bg-white/10 rounded-full text-sm mb-4">
                      {education.status}
                    </span>
                  )}
                  
                  <p className="text-white/70">{education.description}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Education; 