import { Experience, Education, Skill, Project } from './types';

export const experiences: Experience[] = [
  {
    role: "Junior Ruby on Rails Engineer",
    company: "Bateriku.com Sdn Bhd",
    period: "Jan 2026 — Present",
    description: "Develop and maintain backend features using Ruby on Rails for rider and order management systems. Optimize database queries and resolve N+1 issues, improving API response times. Build RESTful APIs and admin dashboard features consumed by internal operations teams. Configure Sidekiq workers with Redis for asynchronous background job processing. Integrate Datadog for application performance monitoring, error tracking, and alerting."
  },
  {
    role: "Software Developer",
    company: "FishThor Game Store",
    period: "Jan 2024 — Dec 2025",
    description: "Managed business operations while developing web applications and Discord bots using Python and Node.js. Built responsive websites with HTML, CSS, and JavaScript, improving customer engagement metrics. Developed Discord bots with moderation, automation, and engagement features. Architected C# desktop applications following MVVM pattern for inventory and customer management. Deployed and managed web applications, APIs, and servers on Ubuntu VPS with Nginx reverse proxy. Configured Cloudflare R2 for object storage and managed DNS records for multiple domains."
  },
  {
    role: "Junior Frontend Developer",
    company: "Odar Group Sdn. Bhd.",
    period: "Oct 2024 — Dec 2024",
    description: "Developed responsive web interfaces using HTML, CSS, and JavaScript frameworks. Collaborated with designers and backend engineers to implement features on schedule. Conducted code reviews and debugging sessions, reducing production bug counts."
  },
  {
    role: "Full Stack Developer (Part-Time)",
    company: "Owlabs",
    period: "Oct 2023 — Jun 2024",
    description: "Built full-stack Ruby on Rails application following MVC architecture with RESTful design patterns. Implemented secure authentication using Devise gem with single-session enforcement and RBAC. Integrated AWS SES for transactional emails and Mapbox API for interactive mapping features. Developed i18n multilingual support enabling seamless language switching across the platform. Performed CRUD operations and managed relational data in MySQL database."
  },
  {
    role: "Service Desk Analyst",
    company: "Flowco (M) Sdn. Bhd.",
    period: "Aug 2022 — Oct 2024",
    description: "Provided Tier-1 technical support via email, web portal, and phone channels. Logged and tracked customer reports using SAP Business One ERP system. Translated complex technical issues into clear language for non-technical users. Operated independently during staff shortages, maintaining service-level commitments."
  },
  {
    role: "Intern Web Developer",
    company: "UiTM Shah Alam",
    period: "Sep 2021 — Feb 2022",
    description: "Built WordPress website from scratch in local environment and deployed via cPanel. Configured custom domain, DNS records, and SSL/TLS certificates for secure live site. Practiced Git-based version control with branching and pull requests."
  }
];

export const education: Education[] = [
  {
    degree: "Diploma in Computer Science",
    institution: "Universiti Teknologi MARA (UiTM) Pahang",
    location: "Raub, Pahang",
    period: "2019 — 2022"
  },
  {
    degree: "Sijil Pelajaran Malaysia (SPM)",
    institution: "SMK Sulaiman",
    location: "Bentong, Pahang",
    period: "2018"
  }
];

export const skills: Skill[] = [
  { category: "Languages", items: ["Ruby", "JavaScript", "Python", "C#", "PHP", "HTML5", "CSS3"] },
  { category: "Frameworks", items: ["Ruby on Rails", "Node.js", "React", "Next.js", "Bootstrap", "SCSS"] },
  { category: "Databases", items: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "MS Access"] },
  { category: "DevOps & Cloud", items: ["Docker", "AWS", "Ubuntu", "Nginx", "Cloudflare R2", "Git"] },
  { category: "Tools", items: ["Datadog", "Sidekiq", "VS Code", "Postman", "cPanel", "WordPress"] },
  { category: "Architecture", items: ["MVC", "MVVM", "REST APIs", "Background Jobs"] }
];

export const projects: Project[] = [
  {
    name: "BukuNota",
    type: "Headless CMS",
    description: "Production-ready headless WordPress frontend with Next.js 16, TypeScript, and Tailwind CSS v4. Features table of contents with scroll tracking, reading progress bar, image optimization, and mobile-first design.",
    tech: ["Next.js 16", "TypeScript", "Tailwind CSS", "WordPress REST API"],
    link: "https://buku-nota-mauve.vercel.app/.net"
  },
  {
    name: "Discord Bots Platform",
    type: "Community Tools",
    description: "Developed Discord bots with moderation, automation, and engagement features using Python and Node.js.",
    tech: ["Node.js", "Python", "Discord.js", "Redis"]
  }
];
