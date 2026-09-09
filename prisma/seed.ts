import { PrismaClient } from "../src/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});
const prisma = new PrismaClient({ adapter });

const categories = [
  {
    name: "QA & Testing",
    order: 1,
    skills: [
      "Manual Testing",
      "Functional Testing",
      "Regression Testing",
      "Smoke Testing",
      "Sanity Testing",
      "Integration Testing",
      "System Testing",
      "UI Testing",
      "End-to-End Testing",
      "User Acceptance Testing (UAT)",
      "Mobile Application Testing",
      "Web Application Testing",
      "Cross-Browser Testing",
      "Exploratory Testing",
      "Positive & Negative Testing",
      "Boundary Value Analysis",
      "Equivalence Partitioning",
    ],
  },
  {
    name: "Automation Testing",
    order: 2,
    skills: ["Automation Testing", "Cypress", "Appium"],
  },
  {
    name: "API Testing & Tools",
    order: 3,
    skills: [
      "API Testing",
      "REST API Testing",
      "API Request & Response Validation",
      "Postman",
      "Swagger",
    ],
  },
  {
    name: "Database Testing",
    order: 4,
    skills: [
      "Database Testing",
      "Data Validation",
      "CRUD Validation",
      "Data Consistency Validation",
      "Backend Verification",
    ],
  },
  {
    name: "QA Practices",
    order: 5,
    skills: [
      "Test Case Design & Execution",
      "Test Scenario Creation",
      "Bug Identification & Reporting",
      "Defect Tracking & Management",
      "Test Documentation",
      "QA Case Writing",
    ],
  },
  {
    name: "Project & Bug Management",
    order: 6,
    skills: [
      "Jira",
      "ClickUp",
      "Ticket Management",
      "Bug Reporting & Assignment",
      "Task/Issue Tracking",
    ],
  },
  {
    name: "Mobile Development",
    order: 7,
    skills: [
      "React Native",
      "Expo CLI",
      "React Navigation",
      "REST API Integration",
      "AsyncStorage",
    ],
  },
  {
    name: "Programming & Web",
    order: 8,
    skills: ["Python (Beginner)", "JavaScript (Beginner)", "HTML", "CSS", "Basic SQL", "CLI"],
  },
  {
    name: "IT & Concepts",
    order: 9,
    skills: [
      "Networking Basics",
      "Hardware Troubleshooting",
      "OS Installation (Windows/Linux)",
      "IT Support & Helpdesk",
      "SDLC",
      "STLC",
      "Agile/Scrum",
      "Defect Reporting",
      "Requirement Analysis",
    ],
  },
  {
    name: "Productivity",
    order: 10,
    skills: ["MS Office", "Google Workspace", "Slack", "Zoom"],
  },
];

async function main() {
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
          data: {
            name: skillName,
            order: i + 1,
            categoryId: category.id,
          },
        });
      }
    }
  }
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
