import { Icons } from "@/components/icons";
import { HomeIcon } from "lucide-react";
import { FaDatabase, FaHeart, FaJava, FaNodeJs, FaPython } from "react-icons/fa";

export const DATA = {
  name: "Yaswanth Challa",
  initials: "CA",
  url: "https://www.yaswanthchalla.tech",
  location: "Tirupati, India",
  locationLink: "https://maps.app.goo.gl/Zbzok1mCik445h1C6",
  description:
    "A developer building cool solutions with open source technologies.",
  summary:
    "I am Yaswanth Challa, a 2nd Year Bachelor of Technology student from India, currently studying Computer Science Engineering. Although I am primarily a **Web Developer**, I am also interested in building scalable and robust backend systems, I also do enjoy working in Frontend side of things.",
  avatarUrl: "/me.jpeg",
  skills: [
    {
      name: "Java",
      icon: <FaJava className="size-3" />,
    },
    {
      name: "JavaScript",
      icon: <Icons.typescript className="size-3" />,
    },
    {
      name: "Node.js",
      icon: <FaNodeJs className="size-3" />,
    },
    {
      name: "Python",
      icon: <FaPython className="size-3" />,
    },
    {
      name: "SQL",
      icon: <FaDatabase className="size-3" />,
    },
    {
      name: "Frontend",
      icon: <FaHeart className="size-3" />,
    },
  ],
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
  ],
  contact: {
    email: "Yaswanthchalla90@gmail.com",
    tel: "+91 7675066933",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/yaswanthchalla",
        icon: Icons.github,

        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/yaswanth-challa-706a40312/",
        icon: Icons.linkedin,

        navbar: true,
      },
      email: {
        name: "Send Email",
        url: "mailto:Yaswanthchalla90@gmail.com",
        icon: Icons.email,

        navbar: false,
      },
    },
  },
  education: [
    {
      school: "Annamacharya Institute of Technology & Sciences, Tirupati",
      href: "",
      degree: "Bachelor of Technology (B.Tech) – Computer Science Engineering",
      logoUrl: "/aits.png",
      start: "2024",
      end: "2028",
    },
    {
      school: "Sri Chaitanya Junior College, Tirupati",
      href: "",
      degree: "Intermediate Education (MPC)",
      logoUrl: "/chaitantya.png",
      start: "2022",
      end: "2024",
    },
  ],
  certifications: [
    "Java Programming – Udemy (2025)",
    "HTML, CSS, JavaScript – Infosys Springboard (2026)",
    "Bootstrap – Infosys Springboard (2026)",
  ],
  projects: [
    {
      title: "CollabHub",
      href: "https://github.com/yaswanthchalla/CollabHub",
      dates: "Hackathon Project",
      active: true,
      description:
        "Developed a full-stack collaborative web platform during a hackathon to improve collaboration efficiency and workflow management for teams. Built responsive and interactive user interfaces using React.js and TypeScript, implemented backend APIs with Node.js and Express.js, integrated MongoDB for data storage, and applied modern UI/UX principles for a better experience.",
      technologies: [
        "React.js",
        "TypeScript",
        "Node.js",
        "Express.js",
        "MongoDB",
        "REST APIs",
        "Git",
        "GitHub",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/yaswanthchalla/CollabHub",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/projects/collabhub.jpg",
    },
    {
      title: "Foodie",
      href: "https://github.com/yaswanthchalla/Foodie",
      dates: "Personal Project",
      active: true,
      description:
        "Developed a fully responsive food delivery website using HTML5, CSS3, and JavaScript. Designed reusable UI components and responsive layouts for desktop and mobile devices, while improving frontend development skills through interactive UI implementation and modern design practices.",
      technologies: [
        "HTML5",
        "CSS3",
        "JavaScript",
        "Bootstrap",
        "Responsive Web Design",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/yaswanthchalla/Foodie",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/projects/foodie.jpg",
    },
  ],
  achievements: [
    {
      title: "Codeathon 2025",
      dates: "2025",
      location: "",
      image: "/achievements/Codeathon2k25.jpeg",
    },
    {
      title: "Github Constellation",
      dates: "June 2024",
      location: "Bangalore",
      image: "/achievements/code2k25win.jpeg",
    },
    {
      title: "Hackaccino",
      dates: "April 2024",
      location: "CSI Bennett University",
      image: "/achievements/code2k24.png",
    },
    {
      title: "HackWithDelhi",
      dates: "April 2024",
      location: "GL Bajaj Institute of Technology and Management",
      image: "/achievements/codecer.png",
    },
    
  ],
} as const;
