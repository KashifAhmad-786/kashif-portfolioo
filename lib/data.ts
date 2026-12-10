// ============================================================
// lib/data.ts — All portfolio content in one place
// Replace placeholder URLs with your actual links before deploy
// ============================================================


export const PERSONAL = {
  name: "Muhammad Kashif",
  title: "Full Stack Developer & AI Automation Specialist",
  tagline:
    "Building Scalable Full Stack Applications, AI ChatBots & n8n Workflow Automation",
  bio: `I am Muhammad Kashif, a Full Stack Developer and AI Automation Specialist focused on building scalable web applications and intelligent automation systems using React.js, Next.js, Node.js, Express.js, and MongoDB.

Beyond traditional web applications, I design end-to-end AI integrations, custom AI ChatBots, and n8n workflow solutions that automate business operations, connect APIs, and streamline real-world workflows.`,
  location: "Lahore, Punjab, Pakistan",
  email: "17kashifahmad@gmail.com",
  github: "https://github.com/KashifAhmad-786",         // ← Replace with your link
  linkedin: "https://www.linkedin.com/in/muhammad-kashif167",  // ← Replace with your link
  resumePdf: "/resume.pdf",                          // ← Place resume.pdf in /public
  avatar: "/kashif.jpeg",                             // ← Place avatar.jpg in /public
  openTo: ["Remote", "On-site", "Full-Time"],
  willingToRelocate: true,
  responseTime: "Within 2 hours",
  availableNow: true,
  phone: "+923019418167",
};

export const METRICS = [
  { value: "10+", label: "Real-World Projects" },
  { value: "2+", label: "Years Experience" },
  { value: "10+", label: "Deployed Web Applications" },
  { value: "100%", label: "On-site Ready" },
];

export const CAREER_PATH = [
  "MERN Stack",
  "Next.js Specialist",
  "Full Stack Engineer",
  "AI Integration",
  "AI Workflow Automation",
  "N8N Workflow Solution",
];

export const EDUCATION = {
  degree: "BS Computer Science",
  university: "Islamia University of Bahawalpur",
  status: "Graduate",
  year: "2026",
};

export const ABOUT_ACHIEVEMENTS = [
  { icon: "rocket", value: "10+", label: "Real-World Projects Built" },
  { icon: "layers", value: "10+", label: "Deployed AI Workflows" },
  { icon: "shield", value: "5+", label: "Auth Flows & Admin Panels" },
  { icon: "cpu", value: "Daily", label: "n8n & AI ChatBot Solutions" },
];

export const SKILLS = [
  {
    category: "Frontend",
    icon: "layout",
    items: [
      "React.js",
      "Next.js",
      "JavaScript (ES6+)",
      "HTML5 / CSS3",
      "Tailwind CSS",
      "Responsive Design",
      "React Router",
      "Context API",
    ],
  },
  {
    category: "Backend",
    icon: "server",
    items: [
      "Node.js",
      "Express.js",
      "REST API Development",
      "Authentication & Authorization",
      "Middleware Architecture",
      "Error Handling",
    ],
  },
  {
    category: "Database",
    icon: "database",
    items: ["MongoDB", "MongoDB Atlas", "Mongoose", "MySQL (Basic)"],
  },
  {
    category: "Tools & Deploy",
    icon: "wrench",
    items: [
      "Git / GitHub",
      "Vercel",
      "VS Code",
      "Postman",
      "Docker (Learning)",
      "Cloudinary",
      "UploadThing",
    ],
  },
  {
    category: "AI & Productivity",
    icon: "cpu",
    items: [
      "AI-Assisted Development",
      "Code Generation Workflows",
      "Debugging with AI",
      "Rapid Prototyping",
    ],
  },
  {
    category: "Soft Skills",
    icon: "users",
    items: [
      "Problem-Solving",
      "Self-Learning",
      "Communication",
      "Team Collaboration",
      "Agile Mindset",
    ],
  },
  {
    category: "AI Tools",
    icon: "bot",
    items: [
      "Claude / Claude Code",
      "Cursor AI",
      "GitHub Copilot",
      "ChatGPT",
      "Prompt Engineering",
      "AI Code Review",
    ],
  },
  {
    category: "AI Workflow Automation",
    icon: "workflow",
    items: [
      "LLM API Integration",
      "RAG Pipelines",
      "Webhook Orchestration",
      "AI Agent Workflows",
      "Automated Data Sync",
      "API Chaining",
    ],
  },
  {
    category: "n8n Workflow Specialist",
    icon: "gitbranch",
    items: [
      "n8n Workflow Design",
      "Webhook Triggers",
      "HTTP Request Nodes",
      "AI Chat & Agent Nodes",
      "Email & CRM Automation",
      "Error Handling & Retries",
    ],
  },
];

export const PROJECTS = [
  {
    id: 1,
    title: "Real Estate Rental Web Application",
    role: "Mern Full-Stack Developer",
    // type: "Final Year Project",
    featured: true,
    // status: "deployed",
    image: "/projects/real-estate.png",   // ← Add screenshot here
    problem:
      "Users needed a platform to browse rental and sale properties, while admins required a system to manage listings, agents, and users.",
    solution: [
      "User registration & secure login",
      "Property search & advanced filtering",
      "Agent & property management system",
      "Full admin dashboard with analytics",
      "Fully responsive mobile-first design",
      "MongoDB Atlas cloud integration",
    ],
    outcome:
      "Complete end-to-end MERN application demonstrating authentication, CRUD operations, and dashboard architecture. Used as Final Year Project.",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB Atlas", "Tailwind CSS"],
    github: "https://github.com/KashifAhmad-786/Real-Estate-Rental-Application",  // ← Replace
    demo: "https://real-estate-rental-application-t2fp.vercel.app",                 // ← Replace
  },
 {
  id: 2,
  title: "Company Management System",
  role: "Full Stack MERN Developer",
  type: "Business Management Web App",
  featured: true,
  status: "deployed",
  image: "/projects/company.png", // ← Add screenshot here
  problem:
    "Managing employees, departments, attendance, and company operations manually leads to inefficiency and poor data management.",
  solution: [
    "Role-based authentication and authorization",
    "Employee and department management",
    "Attendance and leave management",
    "Dashboard with real-time company statistics",
    "Secure CRUD operations with REST APIs",
  ],
  outcome:
    "Built a scalable MERN Stack application that streamlines company operations through a centralized dashboard, secure authentication, and efficient employee management.",
  tech: [
    "React.js",
    "Node.js",
    "Express.js",
    "MongoDB",
    "Tailwind CSS",
    "JWT",
  ],
  github: "https://github.com/KashifAhmad-786/Company_Management_System",
  demo: "https://company-management-system-mu.vercel.app",
},
  {
    id: 3,
    title: "Food Ordering Web Application",
    role: "MERN Stack Developer",
    type: "Full-Stack App",
    featured: true,
    status: "deployed",
    image: "/projects/store.webp", // ← Add screenshot here
    problem:
      "Restaurants need a simple, intuitive online ordering system without complexity.",
    solution: [
      "Product/menu listing with categories",
      "Shopping cart with quantity management",
      "Order tracking & management",
      "Full backend REST API integration",
    ],
    outcome:
      "Practiced complete full-stack MERN workflow. Implemented reusable components and clean API architecture.",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB"],
    github: "https://github.com/KashifAhmad-786/frontend-groceryStore", // ← Replace
    demo: "https://frontend-grocery-store-two.vercel.app",               // ← Replace
  },
  {
    id: 4,
    title: "E-Commerce Store",
    role: "Frontend Developer",
    type: "E-Commerce",
    featured: false,
    status: "deployed",
    image: "/projects/ecommerce.webp",     // ← Add screenshot here
    problem: "Building a complete e-commerce shopping experience with cart and API integration.",
    solution: [
      "Product listing & detail pages",
      "Shopping cart & checkout flow",
      "API-driven product data",
      "Responsive mobile-first UI",
    ],
    outcome: "Demonstrated strong frontend skills with real-world e-commerce UX patterns.",
    tech: ["React.js", "Tailwind CSS", "API Integration"],
    github: "https://github.com/KashifAhmad-786/Ecommerce-garment-shop",   // ← Replace
    demo: "https://ecommerce-garment-shop.vercel.app",                  // ← Replace
  },
  {
    id: 5,
    title: "Core Banking System",
    role: "System Designer / MERN Developer",
    type: "Enterprise App",
    featured: false,
    status: "inprogress",
    image: "/projects/bank.png",       // ← Add screenshot when ready
    problem: "Designing a scalable modular banking architecture for real-world financial operations.",
    solution: [
      "Modular MERN architecture design",
      "Docker containerization",
      "Accounts, transactions & ledger modules",
      "Secure auth & role-based access",
    ],
    outcome: "Currently in active development. Pushing boundaries with enterprise-grade system design.",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Docker"],
    github: "",
    demo: "",
  },
];

export const EXPERIENCE = [
  {
    role: "Freelance Full Stack Developer",
    company: "Self-Employed",
    type: "Freelance",
    period: "2024 – Present",
    current: true,
    icon: "briefcase",
    responsibilities: [
      "Develop responsive React.js and Next.js interfaces for clients",
      "Integrate REST APIs with frontend applications",
      "Build authentication systems and admin dashboards",
      "Deploy projects on cloud hosting platforms (Vercel, etc.)",
      "Collaborate with clients on feature requirements and bug fixes",
    ],
    achievements: [
      "Delivered multiple freelance web solutions",
      "Built reusable React component libraries",
    ],
  },
  {
    role: "React.js Frontend Developer Intern",
    company: "Zamionic Forge",
    type: "Internship",
    period: "2026",
    current: false,
    icon: "building",
    responsibilities: [
      "Worked on React.js frontend tasks and component development",
      "Participated in code reviews and mentorship sessions",
      "Improved UI responsiveness and user experience",
      "Followed Git/GitHub-based team workflow",
    ],
    achievements: [
      "Gained production-style workflow experience",
      "Improved team collaboration & code review skills",
    ],
  },
  {
    role: "AI Automation Intern",
    company: "Remote",
    type: "Internship",
    period: "2026",
    current: false,
    icon: "briefcase",
    responsibilities: [
      "Designed and maintained AI-powered workflow automations",
      "Built n8n workflows using webhooks, APIs, and HTTP request nodes",
      "Integrated AI chatbots and automated business operations",
      "Handled workflow debugging, error handling, and data routing",
      "Tested automation workflows and improved process reliability",
    ],
    achievements: [
      "Built practical AI workflow automation solutions",
      "Improved API and workflow orchestration skills",
    ],
  },
];

export const SEO = {
  title: "Muhammad Kashif | Full Stack Developer",
  description:
    "Muhammad Kashif is a Full Stack Developer from Bahawalpur, Pakistan specializing in Full Stack, AI Integration, AI Workflow Automation, N8N Workflow Specialist. Available for remote, On-site and full-time opportunities.",
  keywords:
    "Full Stack Developer Pakistan, React.js Developer, Next.js Developer, Full Stack JavaScript Developer, Node.js Developer, MongoDB Atlas, Tailwind CSS, REST API Developer, AI Web Integration, Freelance Full Stack Developer, Remote Developer Pakistan",
  url: "https://kashifahmad.vercel.app", // ← Update with your actual domain
  ogImage: "/og-image.png",
};
