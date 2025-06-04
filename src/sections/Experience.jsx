import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const Experience = () => {
  const sectionRef = useRef(null);
  const experienceRef = useRef([]);

  useGSAP(() => {
    // Animation for the main section
    gsap.fromTo(
      sectionRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 1.5 }
    );

    // Animations for each experience item
    experienceRef.current.forEach((item, index) => {
      gsap.fromTo(
        item,
        {
          y: 50,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          delay: 0.1 * index,
          scrollTrigger: {
            trigger: item,
            start: "top bottom-=100",
          },
        }
      );
    });
  }, []);

  const experiences = [
    {
      title: "Project Manager, Marketing Project",
      company: "Fairtrade Network of Asia & Pacific Producers",
      location: "Singapore",
      period: "03/2024 - 07/2024",
      description: "Led Fairtrade awareness campaigns across 12 locations in Sri Lanka, coordinating with export companies and managing all event logistics including promotional outreach, venue setup, and live cooking demos.",
      achievements: [
        "Successfully introduced Fairtrade certification to new audiences",
        "Boosted community engagement",
        "Built strategic partnerships that enhanced Fairtrade's visibility and consumer trust in sustainable trade practices"
      ]
    },
    {
      title: "Fairtrade Youth Ambassador",
      company: "Fairtrade International",
      location: "Bonn, Germany",
      period: "05/2022 - Present",
      description: "Collaborated with international youth networks to promote responsible consumer behavior. Participated in leadership, advocacy, and public speaking workshops to enhance communication and policy influence skills.",
      achievements: [
        "Gained knowledge of international and EU policies, contributing to efforts to promote fair trade",
        "Represented Fairtrade at forums including the European Parliament, UN Climate COPs, and local/national events",
        "Advocated for equitable trade practices and influenced policy changes for a fairer trade system"
      ],
      status: "Present"
    },
    {
      title: "Program Assistant",
      company: "Fairtrade Network of Asia & Pacific Producers",
      location: "Singapore",
      period: "07/2022 - 01/2023",
      description: "Coordinated consultations to develop Youth and Gender Strategies, aligning with organizational objectives.",
      achievements: [
        "Compiled case stories and a picture bank, contributing impactful stories per person to highlight key outcomes",
        "Prepared detailed reports and updates, facilitating effective stakeholder decision-making",
        "Supported country consultants in Social Compliance tasks, ensuring ethical and regulatory adherence"
      ]
    },
    {
      title: "Bank Staff Trainee",
      company: "Bank of Ceylon",
      location: "Sri Lanka",
      period: "09/2019 - 04/2020",
      description: "Provided customer service support, enhancing communication and interpersonal skills.",
      achievements: [
        "Collaborated with the Personal Banking Operations (PBO) Section, gaining exposure to banking processes and operations",
        "Developed teamwork skills while assisting in daily bank activities and client interactions"
      ]
    }
  ];

  return (
    <section id="experience" ref={sectionRef} className="py-20 px-4 md:px-20">
      <h2 className="text-4xl font-bold mb-12 text-center">Professional Experience</h2>
      
      <div className="max-w-4xl mx-auto">
        {experiences.map((experience, index) => (
          <div
            key={index}
            ref={el => experienceRef.current[index] = el}
            className="mb-12 relative"
          >
            {/* Timeline line */}
            {index !== experiences.length - 1 && (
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
                    <h3 className="text-xl font-semibold">{experience.title}</h3>
                    <div className="flex items-center gap-2">
                      <span className="text-white/70 text-sm">{experience.period}</span>
                      {experience.status && (
                        <span className="px-3 py-1 bg-green-500/20 text-green-400 rounded-full text-sm">
                          {experience.status}
                        </span>
                      )}
                    </div>
                  </div>
                  
                  <div className="flex flex-col md:flex-row md:items-center gap-2 mb-4">
                    <p className="text-white/90">{experience.company}</p>
                    <span className="hidden md:inline text-white/50">•</span>
                    <p className="text-white/70">{experience.location}</p>
                  </div>
                  
                  <p className="text-white/70 mb-4">{experience.description}</p>
                  
                  <ul className="list-disc list-inside space-y-2">
                    {experience.achievements.map((achievement, idx) => (
                      <li key={idx} className="text-white/70">
                        {achievement}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
