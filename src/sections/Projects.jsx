import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const Projects = () => {
  const sectionRef = useRef(null);
  const projectsRef = useRef([]);

  useGSAP(() => {
    // Animation for the main section
    gsap.fromTo(
      sectionRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 1.5 }
    );

    // Animations for each project
    projectsRef.current.forEach((project, index) => {
      gsap.fromTo(
        project,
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
            trigger: project,
            start: "top bottom-=100",
          },
        }
      );
    });
  }, []);

  const projectCategories = [
    {
      title: "Machine Learning & AI Projects",
      projects: [
        {
          title: "Dog Breed Classifier",
          description: "Used a pre-trained image classifier to identify dog breeds, showcasing proficiency in transfer learning and fine-tuning machine learning models.",
          technologies: ["Python", "PyTorch", "Pre-trained Models", "Transfer Learning", "Neural Networks"],
          link: "https://github.com/iamramishka/Pre_Trained_Image_Classifier_to_Identify_Dog_Breeds"
        },
        {
          title: "Custom Image Classification",
          description: "Designed and implemented a state-of-the-art custom image classification application using PyTorch, demonstrating expertise in deep learning and neural network design.",
          technologies: ["Python", "PyTorch", "Deep Learning", "Neural Networks"],
          link: "https://github.com/iamramishka/Own_Image_Classifier"
        },
        {
          title: "Bike-Sharing Demand Prediction",
          description: "Predicted bike-sharing demand using AutoGluon, leveraging automated machine learning to optimize prediction models.",
          technologies: ["AutoGluon", "Python", "Machine Learning"],
          link: "https://github.com/iamramishka/Predict-Bike-Sharing-Demand-with-AutoGluon"
        },
        {
          title: "Handwritten Digits Classifier",
          description: "Developed a handwritten digits classifier with PyTorch, implementing deep learning techniques to achieve high accuracy.",
          technologies: ["PyTorch", "Deep Learning", "Neural Networks"],
          link: "https://github.com/iamramishka/ramishka98-Developing-a-Handwritten-Digits-Classifier-with-PyTorch"
        },
        {
          title: "Landmark Classification System",
          description: "Created a landmark classification and tagging system for social media, using machine learning to enhance image recognition and metadata tagging.",
          technologies: ["Machine Learning", "Image Recognition", "Metadata Tagging"],
          link: "https://github.com/iamramishka/Landmark-Classification-Tagging-for-Social-Media-Project"
        },
        {
          title: "Scones Unlimited ML Pipeline",
          description: "Built a complete machine learning workflow for Scones Unlimited on Amazon SageMaker, automating data preprocessing, model training, and deployment.",
          technologies: ["AWS SageMaker", "Machine Learning", "Model Optimization"],
          link: "https://github.com/iamramishka/Build-a-ML-Workflow-For-Scones-Unlimited-On-Amazon-SageMaker"
        }
      ]
    },
    {
      title: "Web Development Projects",
      projects: [
        {
          title: "SafeShare Web Extension",
          description: "Developed a secure browser extension that enables users to share login sessions temporarily without compromising security. Utilizes AES encryption for session protection and a timer API to automatically terminate access after a set period.",
          technologies: ["JavaScript", "AES Encryption", "Timer API", "Web Development", "Browser Extension APIs"],
          link: "https://github.com/iamramishka/SafeShare"
        },
        {
          title: "Hand Gesture Detection Web App",
          description: "Real-time hand gesture detection web application using TensorFlow.js and Fingerpose.",
          technologies: ["TensorFlow.js", "Fingerpose", "Web Development", "JavaScript", "WebGL"],
          link: "https://github.com/iamramishka/Gesture-detection"
        },
        {
          title: "Netflix Website Clone",
          description: "A responsive clone of the Netflix website with modern UI/UX design.",
          technologies: ["HTML", "CSS (Flexbox)", "JavaScript", "Front-End Development"],
          link: "https://github.com/iamramishka/NetflixClone"
        },
        {
          title: "Twitter Clone Front-End",
          description: "A modern Twitter clone built with ReactJS, featuring responsive design and interactive UI components.",
          technologies: ["ReactJS", "JavaScript", "Web Development", "UI/UX Design"],
          link: "https://github.com/iamramishka/Build-a-Twitter-Clone-Front-End-with-ReactJS"
        }
      ]
    },
    {
      title: "Other Projects",
      projects: [
        {
          title: "Library Management System",
          description: "A comprehensive library management system with database integration and user-friendly interface.",
          technologies: ["C#", "Windows Forms", "Database Management", "Object-Oriented Programming"],
          link: "https://github.com/iamramishka/Library-Management-System"
        },
        {
          title: "SWatch Chrome Extension",
          description: "A Chrome web extension for enhanced browsing experience.",
          technologies: ["JavaScript", "Chrome Extension APIs", "HTML", "CSS"],
          link: "https://chromewebstore.google.com/detail/gdepggcoihaogdmlbfembjdplepllche?utm_source=item-share-cb"
        },
        {
          title: "Link Checker Application",
          description: "A desktop application for checking and validating links.",
          technologies: ["Python", "Tkinter"],
          link: "https://github.com/iamramishka/Link-Checker"
        },
        {
          title: "Advanced To-Do List Chrome Extension",
          description: "A feature-rich to-do list Chrome extension with Excel integration.",
          technologies: ["JavaScript", "HTML", "CSS", "Chrome Extension APIs", "Excel Integration"],
          link: "https://github.com/iamramishka/To-Do-Very-Easy"
        },
        {
          title: "Email Application",
          description: "A desktop email client with modern features and intuitive interface.",
          technologies: ["Java", "Object-Oriented Programming", "JavaFX", "Email Handling APIs"],
          link: "https://github.com/iamramishka/Link-Checker"
        }
      ]
    }
  ];

  return (
    <section id="projects" ref={sectionRef} className="py-20 px-4 md:px-20">
      <h2 className="text-4xl font-bold mb-12 text-center">My Projects</h2>
      
      {projectCategories.map((category, categoryIndex) => (
        <div key={categoryIndex} className="mb-16">
          <h3 className="text-2xl font-semibold mb-8 text-center">{category.title}</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {category.projects.map((project, projectIndex) => (
              <div
                key={projectIndex}
                ref={el => projectsRef.current[categoryIndex * category.projects.length + projectIndex] = el}
                className="bg-white/5 backdrop-blur-sm rounded-lg p-6 hover:bg-white/10 transition-all duration-300"
              >
                <h4 className="text-xl font-semibold mb-3">{project.title}</h4>
                <p className="text-white/70 mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-3 py-1 bg-white/10 rounded-full text-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-white/10 hover:bg-white/20 px-4 py-2 rounded-lg transition-colors duration-300"
                >
                  View Project
                </a>
              </div>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
};

export default Projects; 