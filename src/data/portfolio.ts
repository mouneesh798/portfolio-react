import {
  SiSpringboot,
  SiMysql,
  SiGit,
  SiGithub,
  SiJavascript,
  SiHtml5,
  SiCss,
  SiBootstrap,
  SiApachemaven,
  SiPostman,
} from 'react-icons/si';

import { TbBrandVscode, TbApi } from "react-icons/tb";
import { FaLaptopCode, FaServer, FaDatabase, FaTools, FaJava } from "react-icons/fa";

export const PORTFOLIO_DATA = {
  hero: {
    name: "Mouneeshwaran B",
    titles: [
      "Java Backend Developer",
      "Spring Boot Developer",
      "Problem Solver",
      "CS Undergraduate",
    ],
    socials: {
      github: "https://github.com/mouneesh798",
      linkedin: "https://www.linkedin.com/in/mouneeshwaran-b-1b2a18291/",
      email: "mailto:mouneeshb123@gmail.com",
    },
  },
  about: {
    bio: "Passionate Computer Science undergraduate at K.S.R. College of Engineering (CGPA: 8.10/10), with a strong foundation in Java, Spring Boot, REST APIs, and MySQL. Currently interning as a Java Developer at Rejoice Company, where I build backend applications using OOP principles, optimize performance, and follow industry coding standards. Actively sharpening Data Structures & Algorithms skills on LeetCode and seeking a Java Full Stack Developer internship or entry-level role to contribute to impactful, real-world projects.",
  },
  skills: [
    {
      category: "Backend",
      icon: FaServer,
      items: [
        { name: "Java", level: 90, icon: FaJava },
        { name: "Spring Boot", level: 85, icon: SiSpringboot },
        { name: "REST APIs", level: 85, icon: TbApi },
      ],
    },
    {
      category: "Frontend",
      icon: FaLaptopCode,
      items: [
        { name: "HTML", level: 85, icon: SiHtml5 },
        { name: "CSS", level: 80, icon: SiCss },
        { name: "JavaScript", level: 75, icon: SiJavascript },
        { name: "Bootstrap", level: 80, icon: SiBootstrap },
      ],
    },
    {
      category: "Database",
      icon: FaDatabase,
      items: [
        { name: "MySQL", level: 85, icon: SiMysql },
        { name: "SQL", level: 85, icon: SiMysql },
      ],
    },
    {
      category: "Tools & Concepts",
      icon: FaTools,
      items: [
        { name: "Git & GitHub", level: 85, icon: SiGit },
        { name: "Maven", level: 75, icon: SiApachemaven },
        { name: "VS Code", level: 90, icon: TbBrandVscode },
        { name: "Postman", level: 80, icon: SiPostman },
        { name: "OOP & DBMS", level: 85, icon: FaServer },
      ],
    },
  ],
  experience: [
    {
      id: 1,
      role: "Java Intern",
      company: "Rejoice Company",
      period: "July 2024 – July 2025",
      description: [
        "Built and optimized Java backend modules using Core Java and OOP principles, improving performance and response times.",
        "Applied Java Collections, Exception Handling, and File I/O to write clean, maintainable enterprise-level code.",
        "Collaborated in an Agile team across the full development lifecycle, from coding to testing and debugging.",
      ],
    },
    {
      id: 2,
      role: "Cloud Computing Intern",
      company: "Thiran 360 AI",
      period: "2024",
      description: [
        "Learned core cloud computing concepts (IaaS, PaaS, SaaS) and architecture design for scalable infrastructure.",
        "Practiced cloud security, identity management, and storage/network configuration through hands-on labs.",
        "Deployed and monitored applications in simulated cloud environments to understand highly available systems.",
      ],
    },
  ],
  projects: [
    {
      id: "api-discovery",
      title: "Adaptive Runtime Shadow API Discovery Framework",
      description: [
        "Built a Java/Spring Boot framework that monitors live API traffic to discover undocumented (shadow) REST endpoints.",
        "Compared discovered APIs against Swagger/OpenAPI specs to flag unauthorized or vulnerable endpoints.",
        "Generated security reports to support API governance and reduce the enterprise attack surface.",
      ],
      techStack: ["Java", "Spring Boot", "REST API", "MySQL", "Swagger/OpenAPI", "Postman", "JSON"],
      githubUrl: "https://github.com/mouneesh798/Adaptive-Runtime-Shadow-API-Discovery-Framework-for-Enterprise-REST-Security",
      liveUrl: "#",
    },
    {
      id: "parking-system",
      title: "Parking Management System",
      description: [
        "Built a Java/Spring Boot backend with REST APIs for vehicle entry/exit, slot allocation, and billing.",
        "Used Spring Data JPA and MySQL with an MVC architecture for maintainable data persistence.",
        "Added input validation, global exception handling, and Postman-tested endpoints for reliability.",
      ],
      techStack: ["Java", "Spring Boot", "REST API", "MySQL", "Git"],
      githubUrl: "https://github.com/mouneesh798/Parking-Management-System",
      liveUrl: "https://github.com/mouneesh798/Parking-Management-System",
    },
    {
      id: "exam-system",
      title: "Online Examination System",
      description: [
        "Built a console-based exam system in Core Java with role-based access for students and admins.",
        "Used the Collections Framework to manage question banks, answers, and automated score tracking.",
        "Implemented exception handling for a stable, modular, and extensible design.",
      ],
      techStack: ["Core Java", "Collections", "OOP", "Exception Handling"],
      githubUrl: "https://github.com/mouneesh798/Online-Examination-System",
      liveUrl: "#",
    },
  ],
  leetcode: {
    totalSolved: 30,
    easy: 20,
    medium: 8,
    hard: 2,
    rating: 0,
    profileUrl: "https://leetcode.com/mouneesh798",
  },
  certifications: [
    {
      id: "hackerrank-3star",
      title: "3-Star Problem Solving on HackerRank",
      issuer: "HackerRank",
      date: "2024",
      url: "#",
    },
    {
      id: "nptel-iot",
      title: "NPTEL – Introduction to Internet of Things",
      issuer: "NPTEL (IIT)",
      date: "2024",
      url: "#",
    },
    {
      id: "rejoice-java",
      title: "Java Internship Certificate",
      issuer: "Rejoice Company",
      date: "2025",
      url: "#",
    },
    {
      id: "thiran-cloud",
      title: "Cloud Computing Internship Certificate",
      issuer: "Thiran 360 AI",
      date: "2024",
      url: "#",
    },
    {
      id: "class-rep",
      title: "Class Representative (2nd Year)",
      issuer: "K.S.R. College of Engineering",
      date: "2024",
      url: "#",
    },
  ],
};
