import { PrismaClient } from "../src/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});
const prisma = new PrismaClient({ adapter });

async function seedProfile() {
  const existing = await prisma.profile.findFirst();
  const data = {
    name: "Jamal Mughal",
    title: "QA Engineer | Software Quality Assurance | Manual & Automation Testing",
    bio: "I'm Muhammad Jamal, known professionally as Jamal Mughal, a QA Engineer with nearly 2 years of experience in manual and automation testing of web and mobile applications across product-based and service-based domains. I have experience in test planning, test case design, end-to-end testing and bug reporting in Agile/Scrum teams, and in guiding team members on QA practices. I am skilled in Cypress and Appium automation, API testing with Postman and Swagger, JMeter performance testing, and SQL database testing. I am a BSIT graduate, Google AI Essentials certified, and currently pursuing Huawei AI certification.",
    email: "jamalmughal308@gmail.com",
    linkedinUrl: "https://www.linkedin.com/in/jamal-mughal-08290539b",
    githubUrl: "https://github.com/Jamal-Mughal",
  };
  if (existing) {
    await prisma.profile.update({ where: { id: existing.id }, data });
  } else {
    await prisma.profile.create({ data });
  }
}

const categories = [
  {
    name: "QA & Testing", order: 1,
    skills: [
      "Manual Testing", "Functional Testing", "Regression Testing", "Smoke Testing",
      "Sanity Testing", "Integration Testing", "System Testing", "UI Testing",
      "End-to-End Testing", "User Acceptance Testing (UAT)", "Mobile Application Testing",
      "Web Application Testing", "Cross-Browser Testing", "Exploratory Testing",
      "Positive & Negative Testing", "Boundary Value Analysis", "Equivalence Partitioning",
      "UI/UX Testing", "Responsive Testing", "Cross-Device Testing",
      "Black Box Testing", "White Box Testing",
      "POS/RMS Testing", "CRM, UCM & ERP Testing", "AI Chatbot & Voice Bot Testing",
    ],
  },
  { name: "Automation Testing", order: 2, skills: ["Automation Testing", "Cypress", "Appium"] },
  {
    name: "API Testing & Tools", order: 3,
    skills: ["API Testing", "REST API Testing", "API Request & Response Validation", "Postman", "Swagger"],
  },
  { name: "Performance Testing", order: 4, skills: ["JMeter", "Load Testing", "Stress Testing"] },
  {
    name: "Database Testing", order: 5,
    skills: ["Database Testing", "Data Validation", "CRUD Validation", "Data Consistency Validation", "Backend Verification"],
  },
  {
    name: "QA Practices", order: 6,
    skills: ["Test Case Design & Execution", "Test Scenario Creation", "Bug Identification & Reporting", "Defect Tracking & Management", "Test Documentation", "QA Case Writing", "Test Plans & Test Reports"],
  },
  {
    name: "Project & Bug Management", order: 7,
    skills: ["Jira", "ClickUp", "Ticket Management", "Bug Reporting & Assignment", "Task/Issue Tracking", "Azure DevOps", "Trello", "Confluence"],
  },
  {
    name: "Mobile Development", order: 8,
    skills: ["React Native", "Expo CLI", "React Navigation", "REST API Integration", "AsyncStorage"],
  },
  {
    name: "Programming & Web", order: 9,
    skills: ["Python (Beginner)", "JavaScript (Beginner)", "HTML", "CSS", "Basic SQL", "CLI", "React.js", "Vibe Coding"],
  },
  {
    name: "IT & Concepts", order: 10,
    skills: ["Networking Basics", "Hardware Troubleshooting", "OS Installation (Windows/Linux)", "IT Support & Helpdesk", "SDLC", "STLC", "Agile/Scrum", "Defect Reporting", "Requirement Analysis"],
  },
  {
    name: "Productivity", order: 11,
    skills: ["MS Office", "Google Workspace", "Slack", "Zoom", "Docusaurus", "Google Docs", "Google Sheets", "Cursor", "VS Code"],
  },
];

async function seedSkills() {
  const names = categories.map((c) => c.name);
  // removes only the temporary CV-only categories created by the previous seed run
  await prisma.skill.deleteMany({ where: { category: { name: { notIn: names } } } });
  await prisma.skillCategory.deleteMany({ where: { name: { notIn: names } } });

  for (const cat of categories) {
    const category = await prisma.skillCategory.upsert({
      where: { name: cat.name },
      update: { order: cat.order },
      create: { name: cat.name, order: cat.order },
    });
    for (let i = 0; i < cat.skills.length; i++) {
      const skillName = cat.skills[i];
      const existing = await prisma.skill.findFirst({
        where: { name: skillName, categoryId: category.id },
      });
      if (!existing) {
        await prisma.skill.create({
          data: { name: skillName, order: i + 1, categoryId: category.id },
        });
      }
    }
  }
}

const experiences = [
  {
    company: "TechBridge Consultancy",
    role: "QA Engineer",
    startDate: new Date("2025-01-01"),
    isCurrent: true,
    highlights: [
      "## Project and Application Testing",
      "Managed testing of multiple web and mobile application projects simultaneously across product-based and service-based domains.",
      "Led end-to-end manual testing of the Saalvio platform, covering booking, user registration, therapist profiles, session history and payment modules.",
      "Tested the Bokkaata App, a POS application developed for Basant-related business operations, along with other POS applications and systems.",
      "Tested mobile applications developed for different restaurants and their customers, including restaurant-specific customer apps and their related POS workflows; tested order placement, application functionality and integration between customer mobile applications and POS systems, where applicable.",
      "Tested live projects including the Fitness APK and HRM (Human Resource Management), as well as CRM, UCM and ERP applications.",
      "Tested POS/RMS applications, including POS and admin-side sale reports (daily, monthly and summary sales by date, sale details and order details), order posting and calculations; cross-verified data consistency between POS and Admin panels.",
      "Tested admin and branch settings, mobile applications and customer-facing websites, including the official TechBridge Consultancy website and the AI Chef website, \"Aaj Kya Pakaiyen\".",
      "Tested AI chatbots and AI voice/call bots integrated into live projects.",
      "## Manual Testing and QA Responsibilities",
      "Performed functional, regression, smoke, sanity, exploratory, UI/UX, responsive, cross-browser and cross-device testing.",
      "Reviewed requirements and validated new features; prepared, maintained and executed test cases, test scenarios, test plans and test reports.",
      "Identified, documented, tracked and reported defects with clear reproduction steps and supporting evidence; retested fixes and performed regression testing to verify resolution.",
      "Managed bug tracking and testing tasks using Jira and ClickUp.",
      "Collaborated with developers, project managers and UX designers; guided team members on QA practices and testing activities.",
      "## Automation and API Testing",
      "Automated test scenarios using Cypress, including POS automation; worked with Appium for mobile application testing and automation.",
      "Performed REST API testing using Postman and Swagger, validating API responses, status codes, request/response data and authentication.",
      "## Performance and Database Testing",
      "Performed performance testing, including load and stress testing, using JMeter.",
      "Conducted database testing and data validation using SQL.",
      "## AI-Assisted QA",
      "Used AI tools such as Claude and ChatGPT to assist with test case design and test scripting; independently reviewed and validated all AI-generated output before using it in QA activities.",
    ],
    order: 1,
  },
  {
    company: "Frustech",
    role: "Customer Service Representative",
    startDate: new Date("2023-01-01"),
    endDate: new Date("2023-12-31"),
    isCurrent: false,
    highlights: [
      "## Responsibilities",
      "Handled customer inquiries and issues while maintaining accurate records and meeting service targets.",
      "Developed communication, follow-up, problem-solving and stakeholder-handling skills in a fast-paced environment.",
    ],
    order: 2,
  },
];

async function seedExperience() {
  // removes Global Corporate Logistics (not part of the CV)
  await prisma.experience.deleteMany({
    where: { company: { notIn: experiences.map((e) => e.company) } },
  });
  for (const exp of experiences) {
    const existing = await prisma.experience.findFirst({ where: { company: exp.company } });
    if (!existing) {
      await prisma.experience.create({ data: exp });
    } else {
      await prisma.experience.update({ where: { id: existing.id }, data: exp });
    }
  }
}

const builtProjects = [
  {
    title: "Respira App \u2014 Hardware-Software Integration Demo",
    slug: "respira",
    description:
      "A university final year project: a hardware-software integration prototype, a mechanical automated lung-pumping demo controlled wirelessly via a React Native mobile app over Bluetooth. This is a demo/prototype project, not a certified or clinically validated medical device.",
    highlights: [
      "Developed as a hardware-software integration demo: a mechanical lung-pumping prototype controlled via a React Native mobile app over Bluetooth.",
      "Mobile app connects to the hardware device over Bluetooth to provide ON/OFF and speed control.",
      "Demonstrates how a mobile interface and Bluetooth-connected mechanical prototype can be integrated for controlled device operation.",
      "Supported functional and usability testing, documented test results, and identified improvement areas.",
      "Worked across hardware and software requirements, strengthening practical understanding of end-to-end technical delivery.",
      "This is a demo/prototype project, not a certified or clinically validated medical device.",
    ],
    techStack: ["React Native", "Bluetooth Hardware Integration"],
    techNames: ["React Native", "Expo", "React Navigation", "REST APIs"],
    kind: "BUILT",
    order: 1,
  },
  {
    title: "LYRA \u2014 Local-First Personal AI Assistant",
    slug: "lyra",
    description:
      "A personal AI assistant built with a local-first approach to explore AI integration and local model execution. It uses Ollama and locally running Large Language Models (LLMs), with a modular, provider-agnostic architecture: a Python/FastAPI backend and a custom React + TypeScript frontend. Currently runs entirely free and local, with the flexibility to plug in cloud providers later without rewriting the app.",
    highlights: [
      "Built a FastAPI backend with a /chat endpoint, Pydantic request validation, and CORS handling.",
      "Designed a provider-abstraction / adapter-pattern layer so new AI providers can be added without changing the API layer.",
      "Runs Qwen3.5 (4B, quantized) locally via Ollama for fully free, offline inference, chosen to fit real hardware constraints (CPU-only, limited RAM).",
      "Diagnosed and resolved an out-of-memory issue by switching model sizes.",
      "Built a custom React + TypeScript + Vite chat UI with Tailwind CSS v4 and shadcn/ui, including light/dark theming and a distinctive visual identity.",
      "Frontend communicates only with the backend API, never directly with the LLM runtime, keeping a clean separation of concerns.",
      "This is a local/free, open-weight setup today; cloud providers (Claude/OpenAI/Gemini) are a possible future addition, not currently integrated.",
    ],
    techStack: ["Python", "FastAPI", "Ollama", "Qwen", "React", "TypeScript", "Vite", "Tailwind CSS", "shadcn/ui", "Pydantic"],
    techNames: ["Python", "FastAPI", "Ollama", "Qwen", "React", "TypeScript", "Vite", "Tailwind CSS", "shadcn/ui", "Pydantic"],
    kind: "BUILT",
    order: 2,
  },
];

// Projects tested at TechBridge Consultancy (all taken from the CV)
const testedSource = [
  { slug: "tested-saalvio", title: "Saalvio Platform", description: "Led end-to-end manual testing of the platform, covering booking, user registration, therapist profiles, session history and payment modules." },
  { slug: "tested-bokkaata", title: "Bokkaata App", description: "A POS application developed for Basant-related business operations; tested along with other POS applications and systems." },
  { slug: "tested-restaurant-apps", title: "Restaurant Customer Apps and POS Workflows", description: "Mobile applications developed for different restaurants and their customers, including restaurant-specific customer apps and their related POS workflows. Tested order placement, application functionality and integration between customer mobile applications and POS systems, where applicable." },
  { slug: "tested-fitness-apk", title: "Fitness APK", description: "Live project tested at TechBridge Consultancy." },
  { slug: "tested-hrm", title: "HRM (Human Resource Management)", description: "Live project tested at TechBridge Consultancy." },
  { slug: "tested-crm-ucm-erp", title: "CRM, UCM and ERP Applications", description: "Tested CRM, UCM and ERP applications." },
  { slug: "tested-pos-rms", title: "POS/RMS Applications", description: "Tested POS and admin-side sale reports (daily, monthly and summary sales by date, sale details and order details), order posting and calculations; cross-verified data consistency between POS and Admin panels." },
  { slug: "tested-techbridge-website", title: "TechBridge Consultancy Website", description: "Tested the official TechBridge Consultancy customer-facing website." },
  { slug: "tested-ai-chef", title: "AI Chef Website - Aaj Kya Pakaiyen", description: "Tested the AI Chef customer-facing website, \"Aaj Kya Pakaiyen\"." },
  { slug: "tested-ai-bots", title: "AI Chatbots and AI Voice/Call Bots", description: "Tested AI chatbots and AI voice/call bots integrated into live projects." },
];

const testedProjects = testedSource.map((p, i) => ({
  ...p,
  highlights: [] as string[],
  techStack: [] as string[],
  techNames: [] as string[],
  kind: "TESTED",
  order: 20 + i,
}));

const projects = [...builtProjects, ...testedProjects];

async function seedProjects() {
  await prisma.project.deleteMany({
    where: { slug: { notIn: projects.map((p) => p.slug) } },
  });
  for (const proj of projects) {
    const { techNames, ...data } = proj;
    const existing = await prisma.project.findFirst({ where: { slug: proj.slug } });

    const matchedTechs = await prisma.technology.findMany({
      where: { name: { in: techNames } },
    });
    const connectTechs = matchedTechs.map((t) => ({ id: t.id }));

    if (!existing) {
      await prisma.project.create({
        data: { ...data, technologies: { connect: connectTechs } },
      });
    } else {
      await prisma.project.update({
        where: { id: existing.id },
        data: { ...data, technologies: { set: connectTechs } },
      });
    }
  }
}

const education = [
  {
    degree: "Bachelor of Science in Information Technology (BSIT)",
    institution: "University of Education",
    location: "Lahore",
    startYear: 2021,
    endYear: 2025,
    order: 1,
  },
  {
    degree: "DAE \u2014 Electrical Engineering",
    institution: "Govt. College of Technology",
    location: "Jhang",
    startYear: 2017,
    endYear: 2020,
    order: 2,
  },
  {
    degree: "Matriculation (Science)",
    institution: "Govt. Boys High School",
    location: "Jhang",
    startYear: 2015,
    endYear: 2017,
    order: 3,
  },
];

async function seedEducation() {
  for (const edu of education) {
    const existing = await prisma.education.findFirst({
      where: { degree: edu.degree, institution: edu.institution },
    });
    if (!existing) {
      await prisma.education.create({ data: edu });
    } else {
      await prisma.education.update({ where: { id: existing.id }, data: edu });
    }
  }
}

const certifications = [
  {
    name: "Web Development Course",
    issuer: "Nexskill Arfa",
    year: 2023,
    status: "CERTIFIED",
    description:
      "Covered full-stack development concepts: the technology stacks used in full-stack applications, how full-stack developers approach building software end to end, a Python overview, and core web/software development fundamentals.",
    order: 1,
  },
  {
    name: "Google AI Essentials",
    issuer: "Coursera",
    year: 2026,
    status: "CERTIFIED",
    description:
      "Covered practical modern AI usage: prompting techniques, working effectively with AI tools, and understanding how to apply modern AI systems in real workflows.",
    order: 2,
  },
  {
    name: "Huawei AI",
    issuer: "CyberPulse Institute of Technology",
    year: null,
    status: "IN_PROGRESS",
    description:
      "Covers data management and analysis with Python (NumPy, Pandas), building dashboards, and modern AI topics including how LLMs work, AI fine-tuning, model training, and agentic AI.",
    order: 3,
  },
];

async function seedCertifications() {
  await prisma.certification.updateMany({
    where: { name: "Data Analysis & Applied AI" },
    data: { name: "Huawei AI" },
  });
  for (const cert of certifications) {
    const existing = await prisma.certification.findFirst({
      where: { name: cert.name, issuer: cert.issuer },
    });
    if (!existing) {
      await prisma.certification.create({ data: cert });
    } else {
      await prisma.certification.update({ where: { id: existing.id }, data: cert });
    }
  }
}

const techCategories = [
  {
    name: "Development", order: 1,
    items: [
      { name: "Next.js", description: "Used for the full-stack portfolio application: routing, server-side rendering and the CMS-driven frontend." },
      { name: "React", description: "Core UI library used to build reusable, component-based interfaces." },
      { name: "TypeScript", description: "Adds static typing across the project for safer, more maintainable code." },
      { name: "JavaScript", description: "Underlying language for frontend logic, Node.js tooling and test scripting." },
      { name: "HTML", description: "Semantic markup foundation for accessible, structured pages." },
      { name: "CSS", description: "Styling foundation, used alongside Tailwind CSS for custom effects." },
      { name: "Tailwind CSS", description: "Utility-first CSS framework used for styling this portfolio and the LYRA chat interface." },
      { name: "Vite", description: "Build tool and dev server used for the LYRA React frontend." },
      { name: "shadcn/ui", description: "Component library used to build the LYRA chat interface." },
      { name: "React Native", description: "Used to build the Respira App's cross-platform mobile interface." },
      { name: "Expo", description: "Used to develop and test the React Native mobile app efficiently." },
      { name: "React Navigation", description: "Screen navigation for React Native mobile applications." },
    ],
  },
  {
    name: "Backend / Database", order: 2,
    items: [
      { name: "Node.js", description: "JavaScript runtime powering the app's server-side logic and tooling." },
      { name: "Express.js", description: "Familiar with building REST APIs and middleware-based backend services." },
      { name: "Python", description: "Used for the LYRA backend and for QA test scripting." },
      { name: "FastAPI", description: "Python web framework behind LYRA's /chat API." },
      { name: "Pydantic", description: "Used for request validation in LYRA's backend." },
      { name: "Prisma", description: "Database ORM and data-access layer for this portfolio's CMS architecture." },
      { name: "PostgreSQL", description: "Relational database used to store all portfolio content." },
      { name: "Neon", description: "Serverless PostgreSQL hosting used for this project's database." },
      { name: "REST APIs", description: "Designing, consuming and testing RESTful API endpoints." },
      { name: "Basic SQL", description: "Writing and understanding SQL queries for database testing, data validation and API validation." },
    ],
  },
  {
    name: "QA / Testing", order: 3,
    items: [
      { name: "Cypress", description: "Used for web application automation and end-to-end testing, including POS automation." },
      { name: "Postman", description: "Used for REST API testing, request/response validation and debugging." },
      { name: "Appium", description: "Used for mobile application automation and testing workflows." },
      { name: "Swagger", description: "Used to understand and test documented API endpoints." },
      { name: "JMeter", description: "Used for performance testing, including load and stress testing." },
      { name: "Manual Testing", description: "Hands-on functional and exploratory testing of applications." },
      { name: "Automation Testing", description: "Building automated test coverage to support regression testing." },
      { name: "API Testing", description: "Validating API endpoints, requests, responses and edge cases." },
      { name: "Mobile Testing", description: "Testing mobile applications across functional and usability aspects." },
      { name: "Web Testing", description: "Testing web applications for functional correctness and usability." },
    ],
  },
  {
    name: "Project / Collaboration", order: 4,
    items: [
      { name: "Git", description: "Version control for tracking and managing code changes." },
      { name: "GitHub", description: "Hosting this project's repository and managing version history." },
      { name: "ClickUp", description: "Used for bug reporting, task management and ticket tracking." },
      { name: "Jira", description: "Used for ticket tracking and QA workflow management." },
      { name: "Azure DevOps", description: "Used for work item tracking and team collaboration." },
      { name: "Trello", description: "Used for task and board-based project tracking." },
      { name: "Confluence", description: "Used for team documentation and knowledge sharing." },
      { name: "Slack", description: "Used for day-to-day team communication." },
      { name: "Vercel", description: "Deployment platform hosting this portfolio." },
      { name: "VS Code", description: "Primary code editor used to build this entire project." },
      { name: "Cursor", description: "AI-assisted code editor used in development work." },
    ],
  },
  {
    name: "AI / Productivity", order: 5,
    items: [
      { name: "AI Prompting", description: "Using AI tools effectively to accelerate development and QA workflows." },
      { name: "AI-assisted development", description: "Leveraging AI-assisted tools throughout the build and testing process." },
      { name: "Claude and ChatGPT", description: "AI tools used to assist test case design and test scripting, with all output independently reviewed and validated." },
      { name: "Ollama", description: "Runs open-weight LLMs locally; powers LYRA's local-first inference." },
      { name: "Qwen", description: "Open-weight LLM (Qwen3.5, 4B quantized) run locally for LYRA." },
    ],
  },
];

async function seedTechnologies() {
  const catNames = techCategories.map((c) => c.name);
  // removes only the temporary CV-only categories from the previous run (e.g. "Database")
  await prisma.technology.deleteMany({ where: { category: { name: { notIn: catNames } } } });
  await prisma.techCategory.deleteMany({ where: { name: { notIn: catNames } } });

  for (const cat of techCategories) {
    const category = await prisma.techCategory.upsert({
      where: { name: cat.name },
      update: { order: cat.order },
      create: { name: cat.name, order: cat.order },
    });
    for (let i = 0; i < cat.items.length; i++) {
      const item = cat.items[i];
      const existing = await prisma.technology.findFirst({
        where: { name: item.name, categoryId: category.id },
      });
      if (existing) {
        await prisma.technology.update({
          where: { id: existing.id },
          data: { description: item.description, order: i + 1 },
        });
      } else {
        await prisma.technology.create({
          data: { name: item.name, description: item.description, order: i + 1, categoryId: category.id },
        });
      }
    }
  }
}

async function main() {
  await seedProfile();
  await seedSkills();
  await seedExperience();
  await seedTechnologies(); // before projects so links exist
  await seedProjects();
  await seedEducation();
  await seedCertifications();
  console.log("Seeding complete.");
}
main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });