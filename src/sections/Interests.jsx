import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const Interests = () => {
  const sectionRef = useRef(null);
  const interestCardRefs = useRef([]);
  const hobbyCardRefs = useRef([]);

  useGSAP(() => {
    // Animation for the main section
    gsap.fromTo(
      sectionRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 1.5 }
    );

    // Animation for each interest card
    interestCardRefs.current.forEach((card, index) => {
      gsap.fromTo(
        card,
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
            trigger: card,
            start: "top bottom-=100",
          },
        }
      );
    });

    // Animation for each hobby card
    hobbyCardRefs.current.forEach((card, index) => {
      gsap.fromTo(
        card,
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
            trigger: card,
            start: "top bottom-=100",
          },
        }
      );
    });
  }, []);

  const interests = [
    {
      title: "Project Management",
      description: "Passionate about leading and managing projects, ensuring successful delivery and team collaboration.",
      icon: "📋"
    },
    {
      title: "Software Development",
      description: "Enthusiastic about creating innovative software solutions and exploring new technologies.",
      icon: "💻"
    },
    {
      title: "Web Development",
      description: "Interested in building modern, responsive, and user-friendly web applications.",
      icon: "🌐"
    },
    {
      title: "Data Analytics",
      description: "Fascinated by data-driven insights and the power of analytics in decision-making.",
      icon: "📊"
    }
  ];

  const hobbies = [
    {
      title: "Video Editing",
      description: "Creating engaging video content and exploring creative storytelling through visual media.",
      icon: "🎬"
    },
    {
      title: "Blogging",
      description: "Sharing knowledge and experiences through written content and engaging with the community.",
      icon: "✍️"
    },
    {
      title: "Travelling",
      description: "Exploring new places, cultures, and experiences around the world.",
      icon: "✈️"
    },
    {
      title: "Technology",
      description: "Staying updated with the latest tech trends and innovations.",
      icon: "🔧"
    }
  ];

  return (
    <section id="interests" ref={sectionRef} className="py-20 px-4 md:px-20">
      <h2 className="text-4xl font-bold mb-12 text-center">Interests & Hobbies</h2>
      
      <div className="max-w-6xl mx-auto">
        {/* Interests Section */}
        <div className="mb-16">
          <h3 className="text-2xl font-semibold mb-8 text-center">Professional Interests</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {interests.map((interest, index) => (
              <div
                key={index}
                ref={el => interestCardRefs.current[index] = el}
                className="bg-white/5 backdrop-blur-sm rounded-lg p-6 hover:bg-white/10 transition-all duration-300"
              >
                <div className="flex items-start gap-4">
                  <span className="text-3xl">{interest.icon}</span>
                  <div>
                    <h4 className="text-xl font-semibold mb-2">{interest.title}</h4>
                    <p className="text-white/70">{interest.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Hobbies Section */}
        <div>
          <h3 className="text-2xl font-semibold mb-8 text-center">Personal Hobbies</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {hobbies.map((hobby, index) => (
              <div
                key={index}
                ref={el => hobbyCardRefs.current[index] = el}
                className="bg-white/5 backdrop-blur-sm rounded-lg p-6 hover:bg-white/10 transition-all duration-300"
              >
                <div className="flex items-start gap-4">
                  <span className="text-3xl">{hobby.icon}</span>
                  <div>
                    <h4 className="text-xl font-semibold mb-2">{hobby.title}</h4>
                    <p className="text-white/70">{hobby.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Interests; 