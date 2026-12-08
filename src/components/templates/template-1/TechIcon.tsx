import {
  SiReact, SiJavascript, SiHtml5, SiCss, SiExpo, SiCypress, SiPostman, SiSwagger,
  SiClickup, SiJira, SiApachejmeter, SiCursor, SiTrello, SiConfluence, SiPython,
  SiOllama, SiAnthropic,
} from "react-icons/si";
import { FaDatabase, FaRobot, FaRoute, FaMobileAlt, FaExchangeAlt, FaCode, FaProjectDiagram, FaSlack } from "react-icons/fa";
import type { IconType } from "react-icons";

const iconMap: Record<string, IconType> = {
  Cypress: SiCypress,
  Appium: FaMobileAlt,
  Postman: SiPostman,
  Swagger: SiSwagger,
  JMeter: SiApachejmeter,
  SQL: FaDatabase,
  Jira: SiJira,
  "Azure DevOps": FaProjectDiagram,
  ClickUp: SiClickup,
  Trello: SiTrello,
  Confluence: SiConfluence,
  Slack: FaSlack,
  JavaScript: SiJavascript,
  Python: SiPython,
  "React.js": SiReact,
  HTML5: SiHtml5,
  CSS: SiCss,
  "React Native": SiReact,
  "Expo CLI": SiExpo,
  "React Navigation": FaRoute,
  "REST API Integration": FaExchangeAlt,
  AsyncStorage: FaDatabase,
  Claude: SiAnthropic,
  ChatGPT: FaRobot,
  Ollama: SiOllama,
  Cursor: SiCursor,
  "VS Code": FaCode,
  "Vibe Coding": FaRobot,
};

export default function TechIcon({ name, className }: { name: string; className?: string }) {
  const Icon = iconMap[name] ?? FaDatabase;
  return <Icon className={className} />;
}