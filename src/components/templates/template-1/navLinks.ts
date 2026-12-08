import type { IconType } from "react-icons";
import { FaHome, FaLayerGroup, FaLaptopCode, FaBriefcase, FaFolderOpen, FaGraduationCap, FaAward, FaEnvelope, FaBlog } from "react-icons/fa";

export type NavLink = { href: string; label: string; icon: IconType };

export const navLinks: NavLink[] = [
  { href: "/", label: "Home", icon: FaHome },
  { href: "/skills", label: "Skills", icon: FaLayerGroup },
  { href: "/work-with", label: "Work With", icon: FaLaptopCode },
  { href: "/experience", label: "Experience", icon: FaBriefcase },
  { href: "/projects", label: "Projects", icon: FaFolderOpen },
  { href: "/education", label: "Education", icon: FaGraduationCap },
  { href: "/certifications", label: "Certifications", icon: FaAward },
  { href: "/blog", label: "Blog", icon: FaBlog },
  { href: "/contact", label: "Contact", icon: FaEnvelope },
];

// Desktop navbar: kept short on purpose (Skills/Work With/Education/Certifications
// still live at their own routes, reachable via Home preview "View All" links + footer).
export const navbarLinks: NavLink[] = navLinks.filter((link) =>
  ["/", "/experience", "/projects", "/blog"].includes(link.href)
);

// Contact is rendered separately as a visually distinct pill CTA, not a plain nav item.
export const contactLink: NavLink = navLinks.find((link) => link.href === "/contact")!;

// Footer shows the complete sitemap.
export const footerLinks: NavLink[] = navLinks;
