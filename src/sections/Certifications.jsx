import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const Certifications = () => {
  const sectionRef = useRef(null);
  const certificationCardRefs = useRef([]);
  const achievementCardRefs = useRef([]);

  useGSAP(() => {
    // Animation for the main section
    gsap.fromTo(
      sectionRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 1.5 }
    );

    // Animation for each certification card
    certificationCardRefs.current.forEach((card, index) => {
      gsap.fromTo(
        card,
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
            trigger: card,
            start: "top bottom-=100",
          },
        }
      );
    });

    // Animation for each achievement card
    achievementCardRefs.current.forEach((card, index) => {
      gsap.fromTo(
        card,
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
            trigger: card,
            start: "top bottom-=100",
          },
        }
      );
    });
  }, []);

  const certifications = [
    {
      title: "Google Project Management Specialization",
      issuer: "Google",
      category: "Project Management"
    },
    {
      title: "Google IT Support Specialization",
      issuer: "Google",
      category: "IT Support"
    },
    {
      title: "Google Data Analytics Specialization",
      issuer: "Google",
      category: "Data Analytics"
    },
    {
      title: "Agile Project Management",
      issuer: "Google",
      category: "Project Management"
    },
    {
      title: "Google Digital Marketing & E-commerce Specialization",
      issuer: "Google",
      category: "Digital Marketing"
    },
    {
      title: "IBM Cybersecurity Analyst Specialization",
      issuer: "IBM",
      category: "Cybersecurity"
    },
    {
      title: "Google Cloud Skills Boost",
      issuer: "Google",
      category: "Cloud Computing"
    },
    {
      title: "AWS Machine Learning Engineer Nanodegree",
      issuer: "Udacity",
      category: "Machine Learning"
    },
    {
      title: "AI Programming with Python Nanodegree",
      issuer: "Udacity",
      category: "Artificial Intelligence"
    },
    {
      title: "Human Resource Management Specialization",
      issuer: "University of Minnesota",
      category: "Human Resources"
    }
  ];

  const achievements = [
    {
      title: "Grand Finalist, META 2.0+ Research Competition",
      organization: "Entrepreneurship and Innovation Club & Leo Club, University of Colombo",
      category: "Research"
    },
    {
      title: "Round 01 Passed, Mora UXplore 2.0",
      organization: "IEEE Student Branch of University of Moratuwa",
      category: "UX Design"
    },
    {
      title: "Fairtrade Youth Ambassador",
      organization: "Fairtrade International, Germany",
      category: "Leadership",
      status: "Present"
    },
    {
      title: "President, Innovators' Club",
      organization: "Sabaragamuwa University of Sri Lanka",
      category: "Leadership",
      status: "Present"
    },
    {
      title: "Junior Treasurer, Society of Technological Studies",
      organization: "Sabaragamuwa University of Sri Lanka",
      category: "Leadership",
      status: "Present"
    },
    {
      title: "Program Assistant",
      organization: "Fairtrade Network of Asia & Pacific Producers, Singapore",
      category: "Professional"
    },
    {
      title: "School Leaver",
      organization: "Bank of Ceylon, Sri Lanka",
      category: "Professional"
    },
    {
      title: "Project Manager, Empowering Sri Lankan Communities Through Fairtrade",
      organization: "Fairtrade Network of Asia & Pacific Producers, Singapore",
      category: "Project Management"
    }
  ];

  return (
    <section id="certifications" ref={sectionRef} className="py-20 px-4 md:px-20">
      <h2 className="text-4xl font-bold mb-12 text-center">Certifications & Achievements</h2>
      
      <div className="max-w-6xl mx-auto">
        {/* Certifications Section */}
        <div className="mb-20">
          <h3 className="text-2xl font-semibold mb-8 text-center">Certifications</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certifications.map((cert, index) => (
              <div
                key={index}
                ref={el => certificationCardRefs.current[index] = el}
                className="bg-white/5 backdrop-blur-sm rounded-lg p-6 hover:bg-white/10 transition-all duration-300"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h4 className="text-lg font-semibold mb-2">{cert.title}</h4>
                    <p className="text-white/70">{cert.issuer}</p>
                  </div>
                  <span className="px-3 py-1 bg-white/10 rounded-full text-sm whitespace-nowrap">
                    {cert.category}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Achievements Section */}
        <div>
          <h3 className="text-2xl font-semibold mb-8 text-center">Achievements</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {achievements.map((achievement, index) => (
              <div
                key={index}
                ref={el => achievementCardRefs.current[index] = el}
                className="bg-white/5 backdrop-blur-sm rounded-lg p-6 hover:bg-white/10 transition-all duration-300"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h4 className="text-lg font-semibold mb-2">{achievement.title}</h4>
                    <p className="text-white/70">{achievement.organization}</p>
                  </div>
                  <span className="px-3 py-1 bg-white/10 rounded-full text-sm whitespace-nowrap">
                    {achievement.category}
                  </span>
                  {achievement.status && (
                    <span className="px-3 py-1 bg-green-500/20 text-green-400 rounded-full text-sm ml-2">
                      {achievement.status}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Certifications; 