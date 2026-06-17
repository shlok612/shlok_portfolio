import { FaJava } from 'react-icons/fa';
import { 
  SiSpringboot, 
  SiRedis, 
  SiReact, 
  SiNodedotjs, 
  SiMysql, 
  SiMongodb, 
  SiPython, 
  SiJavascript
} from 'react-icons/si';

import quickdropImg from '../assets/quickdrop.png';
import katconnectImg from '../assets/katconnect.png';
import saasBackendImg from '../assets/saas-backend.png';

import certRedis from '../assets/cert-redis.png';
import certGfg from '../assets/cert-gfg.png';
import certHackfest from '../assets/cert-hackfest.png';

export const personalInfo = {
  name: "SHLOK KATIYAR",
  title: "Java Backend Engineer & Full Stack Builder",
  subtitle: "3rd-year CSIT student at ITER-SOA, Bhubaneswar",
  email: "shlokkatiyar612@gmail.com",
  phone: "+91 9118843402",
  github: "https://github.com/shlok612",
  linkedin: "https://www.linkedin.com/in/shlok-katiyar-4847bb362/",
  codolio: "https://codolio.com/profile/shlok_612",
  web3formsKey: "YOUR_WEB3FORMS_ACCESS_KEY_HERE" // Get a free key instantly from https://web3forms.com
};

export const skills = [
  {
    name: "Java",
    percentage: 95,
    icon: FaJava,
    color: "#007396",
    shadowColor: "rgba(0, 115, 150, 0.4)"
  },
  {
    name: "Spring Boot",
    percentage: 92,
    icon: SiSpringboot,
    color: "#6DB33F",
    shadowColor: "rgba(109, 179, 63, 0.4)"
  },
  {
    name: "Redis",
    percentage: 85,
    icon: SiRedis,
    color: "#DC382D",
    shadowColor: "rgba(220, 56, 45, 0.4)"
  },
  {
    name: "React",
    percentage: 88,
    icon: SiReact,
    color: "#61DAFB",
    shadowColor: "rgba(97, 218, 251, 0.4)"
  },
  {
    name: "Node.js",
    percentage: 85,
    icon: SiNodedotjs,
    color: "#339933",
    shadowColor: "rgba(51, 153, 51, 0.4)"
  },
  {
    name: "MySQL",
    percentage: 85,
    icon: SiMysql,
    color: "#4479A1",
    shadowColor: "rgba(68, 121, 161, 0.4)"
  },
  {
    name: "MongoDB",
    percentage: 80,
    icon: SiMongodb,
    color: "#47A248",
    shadowColor: "rgba(71, 162, 72, 0.4)"
  },
  {
    name: "Python",
    percentage: 80,
    icon: SiPython,
    color: "#3776AB",
    shadowColor: "rgba(55, 118, 171, 0.4)"
  },
  {
    name: "JavaScript",
    percentage: 90,
    icon: SiJavascript,
    color: "#F7DF1E",
    shadowColor: "rgba(247, 223, 30, 0.4)"
  }
];

export const projects = [
  {
    id: 1,
    title: "QuickDrop",
    subtitle: "Real-time File Sharing Hub",
    description: "A high-performance peer-to-peer file sharing platform built with React, Node.js, and WebRTC. Supports end-to-end encrypted direct data channels, custom download links, and instant share capabilities with clean glassmorphic progress tracking.",
    tags: ["React", "Node.js", "WebRTC", "Socket.io", "Tailwind CSS"],
    githubUrl: "https://github.com/shlok612/quickdrop-frontend",
    liveUrl: "https://www.quickdrop.site/",
    image: quickdropImg,
    bgGradient: "from-blue-600/20 to-cyan-500/20",
    glowColor: "group-hover:shadow-[0_0_30px_rgba(6,182,212,0.2)]",
    borderColor: "hover:border-cyan-500/30"
  },
  {
    id: 2,
    title: "KatConnect",
    subtitle: "SaaS Dev Discussion Workspace",
    description: "A collaborative workspace and discussion forum designed for developer teams. Powered by a robust Spring Boot backend featuring thread isolation, Redis-caching for fast message queries, WebSocket-based real-time chat, and Dockerized deployment configurations.",
    tags: ["Spring Boot", "React", "Redis", "MySQL", "WebSockets", "Docker"],
    githubUrl: "https://github.com/shlok612/KatConnect",
    liveUrl: "https://katconnect.onrender.com/",
    image: katconnectImg,
    bgGradient: "from-purple-600/20 to-pink-500/20",
    glowColor: "group-hover:shadow-[0_0_30px_rgba(168,85,247,0.2)]",
    borderColor: "hover:border-purple-500/30"
  },
  {
    id: 3,
    title: "SAAS-backend",
    subtitle: "Multi-tenant SaaS Infrastructure",
    description: "A multi-tenant SaaS backend built with Spring Boot 3, where multiple organizations share one application with fully isolated data. Every request carries a JWT scoped to a tenant, enforced via a custom ThreadLocal context — making cross-tenant data leaks architecturally impossible. Backed by Redis for refresh-token sessions, caching, and per-tenant rate limiting, with Docker Compose for one-command deployment and Swagger for API docs.",
    tags: ["Spring Boot 3", "Java", "Redis", "JWT", "Docker Compose", "Swagger"],
    githubUrl: "https://github.com/shlok612/saas-backend",
    liveUrl: "https://github.com/shlok612/saas-backend/tree/main/screenshots",
    image: saasBackendImg,
    bgGradient: "from-emerald-600/20 to-teal-500/20",
    glowColor: "group-hover:shadow-[0_0_30px_rgba(16,185,129,0.2)]",
    borderColor: "hover:border-emerald-500/30"
  }
];

export const certificates = [
  {
    id: 1,
    title: "Redis for Java Developers",
    issuer: "Redis",
    date: "2025",
    link: "#",
    image: certRedis,
    bgClass: "from-purple-900/30 to-violet-950/20",
    accentColor: "rgba(168, 85, 247, 0.4)"
  },
  {
    id: 2,
    title: "Summer Internship in Java Backend Development",
    issuer: "GeeksforGeeks",
    date: "2026",
    link: "#",
    image: certGfg,
    bgClass: "from-blue-900/30 to-indigo-950/20",
    accentColor: "rgba(59, 130, 246, 0.4)"
  },
  {
    id: 3,
    title: "Hackfest 2026 - 1st Place Winner",
    issuer: "IIIT Bhubaneswar (ADVAITA 2k26)",
    date: "2026",
    link: "#",
    image: certHackfest,
    bgClass: "from-cyan-900/30 to-teal-950/20",
    accentColor: "rgba(6, 182, 212, 0.4)"
  }
];
