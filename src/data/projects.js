import speakerImg from "../assets/Speaker-isolation.png.jpeg";
import taskImg from "../assets/Task-Manager.png.png";
import githubImg from "../assets/Github-Evaluator.png";

const projects = [
  {
    title: "AI Speaker Isolation & Voice Enhancement",
    image: speakerImg,
    featured: true,
    description:
      "AI-driven speaker isolation and speech enhancement system using deep learning.",
    tech: ["Python", "Deep Learning", "Audio Processing"],
    github: "#",
    demo: "#",
  },

  {
    title: "Smart Task Management System",
    image: taskImg,
    featured: true,
    description:
      "Full-stack MERN task management platform with authentication and workflow tracking.",
    tech: ["React", "Node.js", "MongoDB", "JWT"],
    github: "https://github.com/xzsamar/Project-Management-Tool",
    demo: "#",
  },

  {
    title: "GitHub Profile Evaluator",
    image: githubImg,
    featured: true,
    description:
      "GitHub analytics dashboard powered by GitHub APIs.",
    tech: ["React", "GitHub API", "REST API"],
    github: "https://github.com/xzsamar/portfolio-evaluator",
    demo: "#",
  },

  {
    title: "Real-Time Chat Application",
    featured: false,
    description:
      "Real-time messaging application built using Socket.IO and MongoDB.",
    tech: ["React", "Socket.IO", "MongoDB"],
    github: "https://github.com/xzsamar/Realtime-chat-App",
    demo: "#",
  },

  {
    title: "AI Health Chatbot",
    featured: false,
    description:
      "AI-powered healthcare assistant providing symptom-based guidance.",
    tech: ["React", "Node.js", "MongoDB"],
    github: "http://github.com/xzsamar/AI-healthbot",
    demo: "#",
  },
];

export default projects;