export const profile = {
  name: "Cosmas Cheruiyot Tiongik",
  roles: [
    "Full-Stack Software Developer",
    "ERP Systems Specialist",
    "Solutions Architect",
    "ICT Systems Consultant",
  ],
  tagline:
    "I architect and build end-to-end solutions — from ERP integrations and enterprise web portals to full-stack applications — delivering reliable, production-ready software for government institutions, enterprises, and international clients.",
  location: "Nairobi, Kenya",
  phone: "+254 757 450 716",
  email: "ccosmas001@gmail.com",
  socials: {
    github: "https://github.com/Cosmasrono",
    linkedin: "https://www.linkedin.com/in/cosmas-cheruiyot-a95a3122b/",
    email: "mailto:ccosmas001@gmail.com",
  },
  photo: "/profile.jpeg",
  cv: "/cv.pdf",
};

export const stats = [
  { value: "4+", label: "Years Experience" },
  { value: "50+", label: "Projects Delivered" },
  { value: "10+", label: "ERP Integrations" },
  { value: "5+", label: "Certifications" },
];

export const about = {
  intro:
    "I'm a Full-Stack Software Developer and ICT Systems Specialist based in Nairobi, Kenya, with 4+ years of comprehensive experience spanning ERP systems integration, enterprise web development, network infrastructure, and cloud deployment. I specialise in Microsoft Dynamics 365 Business Central, Laravel, React, and Vue.js — building scalable solutions for government institutions, private enterprises, and international clients.",
  detail:
    "Beyond ERP, I architect production web applications, RESTful APIs, and microservices using PHP, Node.js, and Python. I bring DevOps rigour (Docker, Ansible, CI/CD) and testing discipline (PHPUnit, Pest, PHPStan) to every project. My focus is always the same: translate complex business requirements into reliable, maintainable software that actually ships.",
  education: {
    school: "Kabarak University",
    degree: "Bachelor of Business Information Technology (BBIT)",
    status: "Graduate — 2024",
  },
};

export const skillGroups = [
  {
    title: "ERP & Business Systems",
    accent: "#39FF8B",
    skills: [
      "Dynamics 365 Business Central",
      "Odoo ERP",
      "Zoho CRM",
      "System Integration",
      "AL Extensions",
      "Power Automate",
    ],
  },
  {
    title: "Backend Development",
    accent: "#00E0FF",
    skills: [
      "PHP (Laravel, Yii2)",
      "Node.js",
      "Python",
      "RESTful API Design",
      "Microservices",
      "MySQL / PostgreSQL",
    ],
  },
  {
    title: "Frontend Development",
    accent: "#39FF8B",
    skills: [
      "React.js",
      "Vue.js",
      "Next.js",
      "TypeScript",
      "JavaScript (ES6+)",
      "Tailwind CSS",
    ],
  },
  {
    title: "DevOps & Cloud",
    accent: "#00E0FF",
    skills: [
      "Docker",
      "Ansible",
      "CI/CD Pipelines",
      "Git / GitHub / GitLab",
      "AWS",
      "Azure",
      "Redis",
      "Linux Administration",
    ],
  },
  {
    title: "Testing & Quality",
    accent: "#39FF8B",
    skills: ["PHPUnit", "Pest", "PHPStan", "TDD", "Integration Testing", "Code Review"],
  },
  {
    title: "Network & ICT",
    accent: "#00E0FF",
    skills: [
      "LAN Configuration",
      "Network Security",
      "CCTV Systems",
      "End-User Training",
      "CCNA",
      "ICT Support",
    ],
  },
];

export const projects = [
  {
    title: "EACC Employee Self-Service & Recruitment Portal",
    category: "Government / ERP",
    problem:
      "500+ government employees needed a unified self-service portal for leave, payroll, document management, and recruitment — integrated with existing ERP.",
    solution:
      "Architected a comprehensive Laravel + Vue.js web portal with Microsoft Dynamics 365 Business Central integration via custom API middleware, RBAC, 2FA, and full audit logging.",
    impact:
      "Deployed to production via Docker/Ansible with 85%+ PHPUnit test coverage; streamlined HR operations for the Ethics and Anti-Corruption Commission.",
    tags: ["Laravel", "Vue.js", "Dynamics 365", "Docker", "Ansible", "PHPUnit"],
    image:
      "https://images.unsplash.com/photo-1573164574572-cb89e39749b4?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "E4Impact West Pokot Marketplace",
    category: "E-Commerce",
    problem:
      "Rural farmers in West Pokot had no digital platform to reach buyers across Kenya, limiting their market access and income.",
    solution:
      "Built a full-featured Laravel + React marketplace with product listings, inventory management, order processing, and M-Pesa & Stripe payment integration.",
    impact:
      "Connected hundreds of rural farmers with buyers across Kenya; real-time notifications via Laravel queues with Pest & PHPStan code quality assurance.",
    tags: ["Laravel", "React", "M-Pesa", "Stripe", "Pest", "PHPStan"],
    image:
      "https://images.unsplash.com/photo-1585540083814-ea6ee8af9e4f?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Iansoft Ticketing System",
    category: "Enterprise / Web App",
    problem:
      "Iansoft Technologies needed a structured internal system to manage client support requests, track SLAs, and provide resolution analytics.",
    solution:
      "Designed and built a full-featured Yii2 advanced + Vue.js ticketing platform with role-based access for agents, supervisors, and clients, plus real-time notifications and email alerts.",
    impact:
      "Integrated with existing ERP and client portals; automated escalation workflows reduced average resolution time significantly.",
    tags: ["Yii2", "Vue.js", "REST API", "Docker", "CI/CD", "PHPUnit"],
    image:
      "https://images.unsplash.com/photo-1655720357872-ce227e4164ba?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "AI Crop Recommendation System",
    category: "Machine Learning",
    problem:
      "Kenyan farmers lacked data-driven guidance on which crops to grow based on soil composition and local climate conditions.",
    solution:
      "Developed a Python ML model trained on historical yield and environmental data, served through a Laravel API with a user-friendly web interface.",
    impact:
      "Delivered actionable crop recommendations to farmers, contributing directly to improved agricultural productivity.",
    tags: ["Python", "Machine Learning", "Laravel", "REST API"],
    image:
      "https://images.unsplash.com/photo-1509099381441-ea3c0cf98b94?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Simba Cement Corporate Web Portal",
    category: "Corporate / CMS",
    problem:
      "Simba Cement needed a high-performance corporate portal with a custom CMS, dealer locator, and marketing analytics under high traffic.",
    solution:
      "Designed a Laravel + Vue.js portal with custom CMS, product catalog, Redis caching for performance, Google Analytics integration, and API endpoints for mobile app integration.",
    impact:
      "Delivered a scalable, cache-optimised portal serving high traffic loads with a custom marketing insights dashboard.",
    tags: ["Laravel", "Vue.js", "Redis", "CMS", "Google Analytics"],
    image:
      "https://images.unsplash.com/photo-1573164574397-dd250bc8a598?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "VS Code Extension — Documentation Generator",
    category: "Developer Tool",
    problem:
      "Development teams were spending excessive time writing JSDoc and PHPDoc documentation manually.",
    solution:
      "Created a TypeScript + Node.js VS Code extension that intelligently parses code structure and auto-generates JSDoc/PHPDoc documentation.",
    impact:
      "Published to the VS Code Marketplace; streamlined documentation workflows for development teams.",
    tags: ["TypeScript", "Node.js", "VS Code API"],
    image:
      "https://images.unsplash.com/photo-1528901166007-3784c7dd3653?q=80&w=1200&auto=format&fit=crop",
  },
];

export const experience = [
  {
    org: "Iansoft Technologies",
    role: "ERP & ICT Systems Support Specialist",
    period: "September 2024 — Present",
    desc: "Supporting development, deployment, and maintenance of enterprise ICT systems and web portals for public sector institutions including EACC. Implementing Microsoft Dynamics 365 Business Central ERP integrations with custom Laravel applications, enforcing access control, data integrity, and regulatory compliance.",
  },
  {
    org: "LISH AI Technologies",
    role: "Software Developer / ICT Support",
    period: "January 2024 — April 2024",
    desc: "Supported development and maintenance of AI-integrated web information systems. Implemented REST API integrations, performed bug fixing, system performance improvements, and participated in testing protocols and deployment processes.",
  },
  {
    org: "Kenya Bureau of Standards (KEBS)",
    role: "Network Engineer — ICT Support",
    period: "August 2023 — December 2023",
    desc: "Configured, maintained, and troubleshot LAN infrastructure, routers, switches, access points, and CCTV systems at JKIA Imports Office. Minimised downtime in a critical, compliance-driven public sector environment.",
  },
  {
    org: "Live Software Kenya",
    role: "Software Developer (Remote)",
    period: "January 2021 — December 2023",
    desc: "Developed and maintained backend web applications using PHP (Laravel), REST APIs, and relational databases across multiple concurrent client projects. Implemented Vue.js and React frontends integrated with Laravel backends using Git workflows and Agile methodologies.",
  },
  {
    org: "Upwork & Independent Clients",
    role: "Senior Software Developer & Technical Consultant",
    period: "January 2020 — Present",
    desc: "Led end-to-end software development for 50+ client projects across e-commerce, government systems, property management, healthcare, and enterprise applications. Architected full-stack solutions with Laravel, React, Vue.js, and Node.js; implemented DevOps workflows with Docker and Ansible.",
  },
];

export const certifications = [
  { name: "CCNA 1 & 2", issuer: "Cisco Networking Academy — 2022", color: "#00E0FF" },
  { name: "Web Development Professional Certificate", issuer: "SKIES Academy — 2024", color: "#39FF8B" },
  { name: "SKIES Mentorship Program", issuer: "Full-Stack Development Track — 2024", color: "#00E0FF" },
  { name: "Continuous Professional Development", issuer: "Laravel · DevOps · Cloud · JS Frameworks", color: "#39FF8B" },
];

export const posts = [
  {
    title: "Integrating Dynamics 365 Business Central with Laravel",
    excerpt:
      "Patterns for syncing data reliably between a Laravel application and Business Central via custom API middleware — lessons from the EACC portal build.",
    date: "2025",
    readTime: "9 min",
  },
  {
    title: "Building a Marketplace for Rural Farmers with M-Pesa",
    excerpt:
      "How we connected West Pokot farmers to national buyers using Laravel, React, and M-Pesa Daraja — from architecture to payment reconciliation.",
    date: "2025",
    readTime: "8 min",
  },
  {
    title: "Production-Ready DevOps: Docker + Ansible for PHP Apps",
    excerpt:
      "A practical walkthrough of containerising Laravel applications and automating deployments with Ansible CI/CD pipelines.",
    date: "2025",
    readTime: "7 min",
  },
  {
    title: "Testing PHP Applications at Scale: PHPUnit, Pest & PHPStan",
    excerpt:
      "How to combine unit testing, integration testing, and static analysis to hit 85%+ coverage on enterprise Laravel projects.",
    date: "2025",
    readTime: "6 min",
  },
];

export const techBadges = [
  "Dynamics 365",
  "Laravel",
  "Vue.js",
  "React",
  "Next.js",
  "TypeScript",
  "Python",
  "Node.js",
  "Docker",
  "Ansible",
  "MySQL",
  "REST APIs",
  "PHPUnit",
  "Redis",
  "Azure",
  "CCNA",
];
