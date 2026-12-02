export const site = {
  name: "Ajay Kumar Koilathachetta",
  shortName: "Ajay Kumar",
  title: "SDE 2 (Founding Engineer)",
  company: "Lenity Health",
  companyUrl: "https://www.linkedin.com/company/lenityhealth/",
  tagline:
    "I build production AI systems end to end — voice agents, event-driven backends, and the interfaces that run them.",
  location: "Bengaluru, Karnataka, India",
  email: "ajaykumarkc03@gmail.com",
  url: "https://ajay-portfolio-six.vercel.app",
  links: {
    github: "https://github.com/ajaykumarkc",
    linkedin: "https://www.linkedin.com/in/ajay-kumar-koilathachetta-369675252",
    leetcode: "https://leetcode.com/u/ajaykumarkc03/",
  },
};

export const about = [
  "I'm a software engineer in Bengaluru and a founding engineer at Lenity Health. As the primary engineer on a two-person team, I architected and developed a production voice AI operations and clinical workflow automation platform from scratch — system design, a Java/Spring Boot backend, and a React/TypeScript frontend.",
  "Voice agents for medical practices run on Retell AI, and an event-driven pipeline maps the resulting intents into clinical actions in eClinicalWorks. The platform handles 9,000+ production calls a month and has automated 100+ tele-encounters, reducing staff effort by an estimated 30%.",
  "Before Lenity, I shipped AI-powered reporting features at CAST Software and built inventory systems serving 500+ active users at Powerplay. I care about systems that hold up in production, interfaces that stay out of the way, and owning problems from architecture to deployment.",
];

export type Experience = {
  company: string;
  companyUrl: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  tags: string[];
};

export const experience: Experience[] = [
  {
    company: "Lenity Health",
    companyUrl: "https://www.linkedin.com/company/lenityhealth/",
    role: "Software Engineer II (Founding Engineer)",
    period: "Jan 2026 — Present",
    location: "Bengaluru",
    summary:
      "Primary engineer on a 2-person team, building a production voice AI operations and clinical workflow automation platform from system design through deployment.",
    highlights: [
      "Architected and developed a production voice AI operations and clinical workflow automation platform from scratch as the primary engineer on a 2-person team, owning system design, the Java/Spring Boot backend, and the React/TypeScript frontend.",
      "Designed and built voice agents using Retell AI, defining conversation pathways, conditional flows, agent instructions, and structured post-call analysis configurations for medical practice workflows.",
      "Developed backend systems for call lifecycle management, database schema design and optimization, handling 9,000+ production calls per month; implemented idempotent event processing, locking mechanisms, and error handling for Retell events.",
      "Implemented role-based access control (RBAC) across API endpoints and developed a real-time call tracking dashboard with staff effort analytics.",
      "Designed an event-driven workflow pipeline mapping AI-generated intents to clinical actions through eClinicalWorks (eCW) integration via Cyberdesk, automating 100+ tele-encounters and reducing staff effort by an estimated 30%.",
      "Owned production infrastructure and deployments on AWS Elastic Beanstalk and Amazon RDS, including IP-based access restrictions, SSL/TLS certificate management, and production debugging.",
    ],
    tags: [
      "Java",
      "Spring Boot",
      "React",
      "TypeScript",
      "Retell AI",
      "AWS",
      "Event-Driven Architecture",
    ],
  },
  {
    company: "CAST Software",
    companyUrl: "https://www.castsoftware.com/",
    role: "SDE Intern",
    period: "Jul 2025 — Dec 2025",
    location: "Bengaluru",
    summary:
      "Worked across React and Go microservices on developer-facing product features and infrastructure.",
    highlights: [
      "Developed an Application Report Generation feature using React and Go, with optional AI-generated summaries powered by LangChain and Claude API.",
      "Optimized production Dockerfiles, reducing container image sizes by 500+ MB and accelerating CI/CD pipeline execution.",
      "Integrated OpenAPI/Swagger documentation across Go microservices and implemented deep linking for application flaw insights, improving API discoverability and cross-team debugging workflows.",
    ],
    tags: ["React", "Go", "LangChain", "Claude API", "Docker", "OpenAPI"],
  },
  {
    company: "Powerplay",
    companyUrl: "https://www.getpowerplay.in/",
    role: "SDE Intern",
    period: "Feb 2025 — Jul 2025",
    location: "Bengaluru",
    summary:
      "Built backend systems for construction-management workflows at scale.",
    highlights: [
      "Engineered a Subcontractor Inventory Management System with version history and analytics for 500+ active users.",
      "Reduced API response times by 70% by designing optimized paginated endpoints, and implemented Elasticsearch for rapid Material Return ID search.",
      "Built asynchronous Excel report generation using Amazon SQS and executed database migrations for 2,000+ legacy records.",
    ],
    tags: ["REST APIs", "Elasticsearch", "Amazon SQS"],
  },
];

export const skills: { label: string; items: string[] }[] = [
  {
    label: "Languages",
    items: ["Java", "Go", "Python", "TypeScript", "JavaScript", "SQL", "C++"],
  },
  {
    label: "Frameworks",
    items: ["Spring Boot", "FastAPI", "Node.js", "React", "Next.js", "Redux"],
  },
  {
    label: "Cloud & Infrastructure",
    items: ["AWS", "Docker", "Kubernetes", "Jenkins", "Argo CD", "Linux", "Shell Scripting"],
  },
  {
    label: "Systems & Data",
    items: [
      "REST APIs",
      "Microservices",
      "Event-Driven Architecture",
      "MongoDB",
      "Elasticsearch",
      "Amazon SQS",
    ],
  },
  {
    label: "AI & Developer Tools",
    items: ["Retell AI", "LangChain", "Claude API", "Prometheus", "Grafana", "Git", "OpenAPI/Swagger"],
  },
];

export const achievements = [
  {
    title: "Top 20 · Flipkart Grid 6.0",
    description:
      "Placed in the top 20 among 160,000+ teams across India in Flipkart's flagship engineering challenge.",
    linkLabel: "FLIP-Chart on GitHub",
    url: "https://github.com/ajaykumarkc/FLIP-Chart",
  },
  {
    title: "Global Rank 1753 · LeetCode Weekly Contest 364",
    description:
      "Competitive programming under time pressure, against a global field.",
    linkLabel: "LeetCode profile",
    url: "https://leetcode.com/u/ajaykumarkc03/",
  },
];

export const education = {
  school: "International Institute of Information Technology, Raipur",
  degree: "B.Tech in Computer Science",
  period: "2021 — 2025",
  location: "Raipur, Chhattisgarh",
  detail: "CGPA 7.88 / 10",
};
