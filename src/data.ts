// ─────────────────────────────────────────────────────────────────────────────
//  PORTFOLIO CONTENT — single source of truth.
//  To update the site, edit this file — no other code changes needed.
//  Then run `npm run dev` to preview, or push to GitHub (Vercel auto-deploys).
// ─────────────────────────────────────────────────────────────────────────────

import type { ComponentType } from "react";
import {
  Briefcase,
  Code,
  Database,
  Globe,
  Mail,
  MapPin,
  Server,
  Smartphone,
  Wrench,
} from "@/components/Icons";

export type Icon = ComponentType<{ className?: string }>;

export const personal = {
  name: "Asyraf Arif",
  fullName: "Asyraf Arif bin Azhar",
  role: "Full Stack Programmer",
  focus: "Mobile & Web Development",
  email: "asyrafarifazhar98@gmail.com",
  phone: "+60 11-2893 5593",
  whatsapp: "https://wa.me/601128935593",
  location: "Batu Caves, Selangor, Malaysia",
  resume: "/Asyraf-Arif-Resume-2026.pdf",
  // Add your profile URLs here — links appear automatically once set.
  github: "",
  linkedin: "",
};

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

// Copyright year shown in the footer — bump this when January rolls around.
export const copyrightYear = 2026;

export const stats = [
  { value: "4+", label: "Years experience" },
  { value: "5", label: "Apps shipped to production" },
  { value: "8", label: "Programming languages" },
  { value: "3", label: "Platforms — Web, Android, iOS" },
];

export const about = {
  paragraphs: [
    "I'm Asyraf Arif bin Azhar, a full stack programmer from Selangor, Malaysia, focused on mobile and web development. I'm highly determined and always willing to learn — I love turning ideas into polished, production-ready products.",
    "I build cross-platform apps with Flutter that ship to the App Store, Google Play and the web, and I design the Django REST APIs that power them. I work across the full development lifecycle, from UI/UX planning and backend integration through to deployment.",
    "Beyond mobile, I've maintained SQL Server databases, automated routine operations with SQL Server Agent jobs, and integrated Esri ArcGIS geospatial services into government-grade systems used across Malaysia.",
  ],
  facts: [
    {
      icon: Briefcase,
      label: "Currently",
      value: "Mobile Programmer @ Blue Ocean IT Sdn Bhd",
    },
    { icon: MapPin, label: "Based in", value: "Batu Caves, Selangor, Malaysia" },
    { icon: Globe, label: "Languages", value: "English · Bahasa Melayu" },
    { icon: Mail, label: "Email", value: "asyrafarifazhar98@gmail.com" },
  ],
};

export type Experience = {
  role: string;
  company: string;
  period: string;
  type: string;
  points: string[];
  tags: string[];
};

export const experience: Experience[] = [
  {
    role: "Mobile Programmer",
    company: "Blue Ocean IT Sdn Bhd",
    period: "Jun 2024 — Present",
    type: "Full-time",
    points: [
      "Develop and maintain cross-platform mobile applications with Flutter, delivering clean, responsive UI and a smooth user experience across Web, Android and iOS.",
      "Integrate Esri ArcGIS SDKs for map rendering, geolocation, spatial analysis and offline access — syncing live geospatial data through ArcGIS Online and REST services (JUPEM's MyCartoGo).",
      "Build and deploy production apps to the Google Play Store and Apple App Store, managing release cycles, certificates and platform-specific configurations.",
      "Collaborate with GIS analysts to implement spatial data layers and improve field data-collection workflows via mobile.",
    ],
    tags: ["Flutter", "ArcGIS", "Django", "REST API"],
  },
  {
    role: "Mobile Programmer",
    company: "Dynamic Intellect Sdn Bhd",
    period: "Sep 2023 — May 2024",
    type: "Full-time",
    points: [
      "Built healthcare and inventory platforms (MediExpress, Chiasma Stock Take) with Flutter, shipping to Web, Android and iOS.",
      "Designed and implemented RESTful APIs with Django — user authentication, CRUD operations and mobile data sync.",
      "Integrated third-party libraries and native device features such as camera, GPS and file storage to boost app functionality and engagement.",
      "Optimised app performance by reducing widget rebuilds, improving API response handling and minimising load times.",
      "Practised agile sprint planning and code reviews, using Git and Postman across the full development lifecycle.",
    ],
    tags: ["Flutter", "Django", "PostgreSQL", "Git"],
  },
  {
    role: "Programmer",
    company: "Akal Aspirasi Sdn Bhd",
    period: "Jul 2022 — Aug 2023",
    type: "Full-time",
    points: [
      "Maintained SQL Server databases using SSMS — backups, user access and scheduled maintenance tasks.",
      "Monitored performance and supported optimisation of slow-running queries and indexing under senior DBA guidance.",
      "Created SQL Server Agent jobs and database maintenance plans to automate routine operations.",
    ],
    tags: ["SQL Server", "SSMS", "Database Administration"],
  },
];

export type Project = {
  name: string;
  platforms: string[];
  description: string;
  tech: string[];
  featured?: boolean;
};

export const projects: Project[] = [
  {
    name: "MediExpress",
    platforms: ["Web", "Android", "iOS"],
    description:
      "Healthcare administration platform serving as a centralised digital hub for medical services, claims and healthcare coordination across Malaysia.",
    tech: [
      "Flutter",
      "Dart",
      "Django",
      "REST API",
      "PostgreSQL",
      "Google Play Console",
      "App Store Connect",
    ],
    featured: true,
  },
  {
    name: "MyCartoGo (JUPEM)",
    platforms: ["Android"],
    description:
      "Government mapping and activity-tracking app by JUPEM — base map visualisation, place search, buffer analysis and sports activity recording for users across Malaysia.",
    tech: ["ArcGIS Server", "MS SQL Server", "Android Studio", "REST API"],
    featured: true,
  },
  {
    name: "Chiasma Stock Take",
    platforms: ["Android", "iOS"],
    description:
      "Inventory management and stock-taking app for tracking inventory, conducting stock counts, managing discrepancies and coordinating warehouse operations across locations.",
    tech: ["Flutter", "Dart", "Django", "REST API", "SSMS", "Git"],
  },
  {
    name: "Handled ID",
    platforms: ["Android"],
    description:
      "Digital platform for authorised government personnel to check and manage government summonses.",
    tech: ["Android Studio", "SQLite"],
  },
  {
    name: "Veteran Integrated Benefit System",
    platforms: ["Web"],
    description:
      "Portal for JHEV ATM to manage services and information for Malaysian Armed Forces veterans and their dependents.",
    tech: [".NET", "MS SQL Server", "Visual Studio", "MySQL"],
  },
];

export type SkillGroup = {
  title: string;
  icon: Icon;
  skills: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Programming Languages",
    icon: Code,
    skills: ["Dart", "Python", "Java", "SQL", "JavaScript", "C#", "Kotlin", "C++"],
  },
  {
    title: "Mobile Development",
    icon: Smartphone,
    skills: [
      "Flutter",
      "Android",
      "iOS",
      "Swift",
      "App Store Deployment",
      "Google Play Deployment",
    ],
  },
  {
    title: "Backend & Web",
    icon: Server,
    skills: ["Django", "REST API", ".NET"],
  },
  {
    title: "Databases",
    icon: Database,
    skills: ["SQL Server", "SSMS", "PostgreSQL", "SQLite", "MySQL"],
  },
  {
    title: "GIS & Mapping",
    icon: MapPin,
    skills: ["ArcGIS SDKs", "ArcGIS Server", "ArcGIS Online"],
  },
  {
    title: "Tools & Platforms",
    icon: Wrench,
    skills: ["Git & GitHub", "Postman", "Firebase", "Xcode", "Android Studio", "VS Code", "Canva"],
  },
];

export const education = [
  {
    degree: "Bachelor of Software Engineering (Hons.)",
    school: "Infrastructure University Kuala Lumpur (IUKL)",
    period: "2019 — 2022",
  },
  {
    degree: "Diploma in Information Technology",
    school: "Infrastructure University Kuala Lumpur (IUKL)",
    period: "2016 — 2019",
  },
];

