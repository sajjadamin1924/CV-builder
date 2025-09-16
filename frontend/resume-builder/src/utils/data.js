import TEMPLATE_ONE_IMG from "../assets/template-one.jpeg";
import TEMPLATE_TWO_IMG from "../assets/template-two.jpeg";
import TEMPLATE_THREE_IMG from "../assets/template-three.jpeg";

export const resumeTemplates = [
  {
    id: "01",
    thumbnailImg: TEMPLATE_ONE_IMG,
    colorPaletteCode: "themeOne",
  },
  {
    id: "02",
    thumbnailImg: TEMPLATE_TWO_IMG,
    colorPaletteCode: "themeTwo",
  },
  {
    id: "03",
    thumbnailImg: TEMPLATE_THREE_IMG,
    colorPaletteCode: "themeThree",
  },
];

export const themeColorPalette = {
  themeOne: [
    ["#EBFDFF", "#A1F4FD", "#CEFAFE", "#00B8DB", "#4A5565"],
    ["#E9FBF8", "#B4EFE7", "#93E2DA", "#2AC9A0", "#3D4C5A"],
    ["#E5F4FF", "#E0DBFF", "#C9C2F8", "#8579D1", "#4B4B5C"],
    ["#F0FAFF", "#D6F0FF", "#AFDEFF", "#3399FF", "#445361"],
    ["#FFF5F7", "#FFE0E7", "#FAC6D4", "#F6729C", "#5A5A5A"],
    ["#F9FAFB", "#E4E7EB", "#CBD5E0", "#7F9CF5", "#2D3748"],
    ["#F4FFFD", "#D3FDF2", "#B0E9D4", "#34C79D", "#384C48"],
    ["#FFF7F0", "#FFE6D9", "#FFD2BA", "#FF9561", "#4C4743"],
    ["#F9FCFF", "#E3F0F9", "#C0DDEE", "#6CA6CF", "#46545E"],
    ["#FFDFD6", "#FFF4D7", "#FFE7A0", "#FFD000", "#57534E"],
    ["#EFFCF6", "#C8F0FF", "#99E0FF", "#007BA7", "#2B3A42"],
    ["#F7F7F7", "#E4E4E4", "#CFCFCF", "#4A4A4A", "#222222"],
    ["#E3F2FD", "#90CAF9", "#A8D2F4", "#1E88E5", "#0D47A1"],
  ],
};

export const DUMMY_RESUME_DATA = {
  profileInfo: {
    profileImg: null,
    previewUrl: "",
    fullName: "Sajjad Amin",
    designation: "Senior Software Developer",
    summary:
      "Passionate and results-driven developer with 6+ years of experience building scalable web applications using modern JavaScript frameworks and backend technologies.",
  },
  contactInfo: {
    email: "sajjad.amin@example.com",
    phone: "+92 300 1234567",
    location: "Lahore, Pakistan",
    linkedin: "linkedin.com/in/sajjadamin",
    github: "github.com/sajjadamin",
    website: "sajjadamin.dev",
  },
  workExperience: [
    {
      company: "TechSoft Solutions",
      role: "Frontend Developer",
      startDate: "Jan 2019",
      endDate: "Dec 2020",
      description:
        "Developed responsive web applications using React.js, optimized performance, and collaborated with designers to deliver pixel-perfect UI.",
    },
    {
      company: "NextGen Innovations",
      role: "Full Stack Developer",
      startDate: "Jan 2021",
      endDate: "Jun 2023",
      description:
        "Led the development of end-to-end web solutions using MERN stack, integrated REST APIs, and mentored junior developers.",
    },
    {
      company: "CloudWave Technologies",
      role: "Senior Software Engineer",
      startDate: "Jul 2023",
      endDate: "Present",
      description:
        "Architecting scalable systems, working on cloud-based solutions, and driving adoption of TypeScript and modern tooling across teams.",
    },
  ],
  education: [
    {
      degree: "Bachelor of Science in Computer Science",
      institution: "University of the Punjab",
      startDate: "2014",
      endDate: "2018",
    },
    {
      degree: "Intermediate in Pre-Engineering",
      institution: "Government College Lahore",
      startDate: "2012",
      endDate: "2014",
    },
    {
      degree: "Matriculation in Science",
      institution: "Model High School Lahore",
      startDate: "2010",
      endDate: "2012",
    },
  ],
  skills: [
    { name: "JavaScript", progress: 95 },
    { name: "React", progress: 90 },
    { name: "Node.js", progress: 85 },
    { name: "TypeScript", progress: 80 },
    { name: "MongoDB", progress: 75 },
  ],
  projects: [
    {
      title: "Resume Builder App",
      description:
        "A full-stack application to generate professional resumes with customizable themes and templates.",
      github: "github.com/sajjadamin/resume-builder",
    },
    {
      title: "E-commerce Platform",
      description:
        "Developed a scalable MERN-based e-commerce platform with user authentication, cart, and payment integration.",
      github: "github.com/sajjadamin/ecommerce-platform",
    },
    {
      title: "Chat Application",
      description:
        "Real-time chat app using Socket.IO, Express, and React, with group messaging and notifications.",
      github: "github.com/sajjadamin/chat-app",
    },
  ],
  certifications: [
    {
      title: "React Developer Certification",
      issuer: "Meta",
      year: "2022",
    },
    {
      title: "Node.js Backend Development",
      issuer: "Coursera",
      year: "2021",
    },
  ],
  languages: [
    { name: "English", progress: "100" },
    { name: "Spanish", progress: "70" },
    { name: "French", progress: "40" },
  ],
  interests: ["Reading", "Open Source Contribution", "Hiking"],
};
