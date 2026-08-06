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
        "Engineered Java-based backend modules utilizing Core Java and Object-Oriented principles, ensuring high performance.",
        "Identified and resolved critical application bottlenecks, improving overall system performance and response times.",
        "Adhered to industry-standard coding practices to deliver clean, reusable, and maintainable enterprise-level code.",
        "Leveraged Java Collections Framework, Exception Handling, and File I/O for efficient data manipulation and error management.",
        "Actively contributed to the full software development lifecycle, including testing, debugging, and code optimization.",
        "Collaborated effectively with cross-functional teams, adopting Agile software development practices to accelerate delivery.",
      ],
    },
    {
      id: 2,
      role: "Cloud Computing Intern",
      company: "Thiran 360 AI",
      period: "2024",
      description: [
        "Mastered foundational cloud computing concepts and service models (IaaS, PaaS, SaaS) to design scalable infrastructure.",
        "Explored advanced virtualization techniques, cloud architecture design, and modern deployment methodologies.",
        "Implemented robust cloud security best practices and identity management protocols to safeguard data and resources.",
        "Configured and optimized cloud storage solutions, network topologies, and system monitoring frameworks.",
        "Completed intensive hands-on labs, deploying resilient applications and services in simulated cloud environments.",
        "Gained a comprehensive understanding of architecting and managing highly available, scalable cloud applications.",
      ],
    },
  ],
  projects: [
    {
      id: "api-discovery",
      title: "Adaptive Runtime Shadow API Discovery Framework",
      description: [
        "Engineered an adaptive runtime framework utilizing Java and Spring Boot to autonomously discover undocumented (Shadow) REST APIs.",
        "Monitored live API traffic and dynamic payloads to accurately identify hidden and unmanaged endpoints across the enterprise network.",
        "Developed an automated comparison engine to map discovered active APIs against official Swagger/OpenAPI specifications.",
        "Successfully detected and cataloged unauthorized, deprecated, and vulnerable APIs to enhance overall system security.",
        "Implemented comprehensive API Security Posture Management (ASPM) principles to continuously monitor and assess API risks.",
        "Conducted deep runtime analysis of HTTP requests and responses to identify data leakage and potential security anomalies.",
        "Designed a reporting module to generate actionable security alerts and compliance reports for immediate remediation.",
        "Significantly reduced the enterprise API attack surface by delivering real-time visibility into exposed endpoints.",
        "Strengthened API governance by centralizing discovery, leading to more secure and compliant software development lifecycles.",
      ],
      techStack: ["Java", "Spring Boot", "REST API", "MySQL", "Swagger/OpenAPI", "Postman", "JSON"],
      githubUrl: "https://github.com/mouneesh798/Adaptive-Runtime-Shadow-API-Discovery-Framework-for-Enterprise-REST-Security",
      liveUrl: "#",
    },
    {
      id: "parking-system",
      title: "Parking Management System",
      description: [
        "Developed a robust backend Parking Management System utilizing Java, Spring Boot, REST APIs, and MySQL.",
        "Designed and implemented comprehensive CRUD APIs to manage vehicle entry, exit, automated slot allocation, and dynamic billing.",
        "Integrated Spring Data JPA with MySQL to ensure efficient data persistence and relational data management.",
        "Architected the application using a strict MVC layered approach (Controller, Service, Repository) for maintainability.",
        "Conduct rigorous API endpoint testing and validation using Postman to ensure reliability and accurate data flow.",
        "Implemented global exception handling and robust input validation to enhance API security and user experience.",
        "Automated billing calculations and optimized real-time parking slot tracking to reduce manual intervention.",
        "Utilized Git and GitHub for version control, issue tracking, and collaborative codebase management.",
      ],
      techStack: ["Java", "Spring Boot", "REST API", "MySQL", "Git"],
      githubUrl: "https://github.com/mouneesh798/Parking-Management-System",
      liveUrl: "https://github.com/mouneesh798/Parking-Management-System",
    },
    {
      id: "exam-system",
      title: "Online Examination System",
      description: [
        "Engineered a feature-rich, console-based Online Examination System utilizing Core Java and Object-Oriented principles.",
        "Built a secure role-based authentication module for seamless access control between student and administrator accounts.",
        "Leveraged the Java Collections Framework to efficiently manage dynamic question banks, user answers, and score tracking.",
        "Automated evaluation processes and result generation, significantly improving efficiency compared to manual grading.",
        "Implemented robust exception handling and modular programming practices to ensure high system stability and extensibility.",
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
