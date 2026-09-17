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
    title: "Information Technologist | QA Enthusiast | Mobile Developer",
    bio: "Detail-oriented BSIT graduate with hands-on experience in manual testing, test case design, defect tracking, and React Native mobile development. Passionate about delivering reliable, user-friendly software. Background in customer service and logistics has sharpened communication, cross-functionalteamwork, and problem-solving skills.",
    email: "jamalmughal308@gmail.com",
    linkedinUrl: "https://www.linkedin.com/in/jamal-mughal-08290539",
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
    name: "QA & Testing",
    order: 1,
    skills: [
      "Manual Testing", "Functional Testing", "Regression Testing", "Smoke Testing",
      "Sanity Testing", "Integration Testing", "System Testing", "UI Testing",
      "End-to-End Testing", "User Acceptance Testing (UAT)", "Mobile Application Testing",
      "Web Application Testing", "Cross-Browser Testing", "Exploratory Testing",
      "Positive & Negative Testing", "Boundary Value Analysis", "Equivalence Partitioning",
    ],
  },
  { name: "Automation Testing", order: 2, skills: ["Automation Testing", "Cypress", "Appium"] },
  {
    name: "API Testing & Tools", order: 3,
    skills: ["API Testing", "REST API Testing", "API Request & Response Validation", "Postman", "Swagger"],
  },
  {
    name: "Database Testing", order: 4,
    skills: ["Database Testing", "Data Validation", "CRUD Validation", "Data Consistency Validation", "Backend Verification"],
  },
  {
    name: "QA Practices", order: 5,
    skills: ["Test Case Design & Execution", "Test Scenario Creation", "Bug Identification & Reporting", "Defect Tracking & Management", "Test Documentation", "QA Case Writing"],
  },
  {
    name: "Project & Bug Management", order: 6,
    skills: ["Jira", "ClickUp", "Ticket Management", "Bug Reporting & Assignment", "Task/Issue Tracking"],
  },
  {
    name: "Mobile Development", order: 7,
    skills: ["React Native", "Expo CLI", "React Navigation", "REST API Integration", "AsyncStorage"],
  },
  {
    name: "Programming & Web", order: 8,
    skills: ["Python (Beginner)", "JavaScript (Beginner)", "HTML", "CSS", "Basic SQL", "CLI"],
  },
  {
    name: "IT & Concepts", order: 9,
    skills: ["Networking Basics", "Hardware Troubleshooting", "OS Installation (Windows/Linux)", "IT Support & Helpdesk", "SDLC", "STLC", "Agile/Scrum", "Defect Reporting", "Requirement Analysis"],
  },
  { name: "Productivity", order: 10, skills: ["MS Office", "Google Workspace", "Slack", "Zoom"] },
];

async function seedSkills() {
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
    company: "Frustech",
    role: "Customer Service Representative",
    startDate: new Date("2024-01-01"),
    endDate: new Date("2025-06-30"),
    isCurrent: false,
    highlights: [
      "Delivered high-quality support by addressing inquiries and resolving issues efficiently.",
      "Maintained accurate customer records and consistently met performance targets.",
      "Developed strong communication and problem-solving skills in a fast-paced environment.",
    ],
    order: 1,
  },
  {
    company: "Global Corporate Logistics",
    role: "Truck Dispatcher / Sales",
    startDate: new Date("2025-08-01"),
    endDate: new Date("2025-10-31"),
    isCurrent: false,
    highlights: [
      "Coordinated load bookings and negotiated freight rates with brokers to optimise delivery schedules.",
      "Maintained regular communication with drivers to ensure on-time delivery performance.",
      "Provided daily dispatch support and maintained accurate shipment records.",
    ],
    order: 2,
  },
];

async function seedExperience() {
  for (const exp of experiences) {
    const existing = await prisma.experience.findFirst({
      where: { company: exp.company, role: exp.role },
    });
    if (!existing) {
      await prisma.experience.create({ data: exp });
    } else {
      await prisma.experience.update({ where: { id: existing.id }, data: exp });
    }
  }
}

const projects = [
  {
    title: "Respira App — Hardware-Software Integration",
    description:
      "Designed an Automated Lung Pumping System integrating Bluetooth hardware with a React Native mobile app.",
    highlights: [
      "Designed an Automated Lung Pumping System integrating Bluetooth hardware with a React Native mobile app.",
      "Built a clean, user-friendly UI with wireless automation, demonstrating hardware-software integration.",
      "Conducted functional and usability testing to validate system performance and reliability.",
      "Documented test results and identified improvement areas, applying QA principles to an embedded system.",
    ],
    techStack: ["React Native", "Bluetooth Hardware Integration"],
    order: 1,
  },
];

async function seedProjects() {
  for (const proj of projects) {
    const existing = await prisma.project.findFirst({ where: { title: proj.title } });
    if (!existing) {
      await prisma.project.create({ data: proj });
    } else {
      await prisma.project.update({ where: { id: existing.id }, data: proj });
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
    degree: "DAE — Electrical Engineering",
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
    order: 1,
  },
];

async function seedCertifications() {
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

async function main() {
  await seedProfile();
  await seedSkills();
  await seedExperience();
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
