export type Job = {
  company: string;
  href: string;
  yc?: boolean; // show the "YC W24" tag
  role: string;
  years: string;
  note: string;
};

export type School = {
  name: string;
  href: string;
  degree: string;
  years: string;
};

export type Project = {
  name: string;
  href: string;
  tech: string;
  note?: string;
};

// peek: which hover card the link shows (see Elsewhere.tsx).
export type Link = { name: string; href: string; peek: "resume" | "github" | "linkedin" | "email" };

export const RETAILREADY_URL = "https://www.retailreadyai.com/";
export const YC_URL = "https://www.ycombinator.com/companies/retailready";

export const experience: Job[] = [
  {
    company: "RetailReady",
    href: "https://www.retailreadyai.com/",
    yc: true,
    role: "Full Stack Engineer",
    years: "2025–now",
    note: "Work across our supply chain platform for brands shipping to retailers, from fulfillment to retailer EDI integrations.",
  },
  {
    company: "Trinchero Family Estates",
    href: "https://www.tfewines.com/",
    role: "Full Stack Engineer",
    years: "2024–2025",
    note: "Built and ran 60+ winery websites on AWS, including stores serving 330k+ users.",
  },
  {
    company: "ASUCD Pantry",
    href: "https://thepantry.ucdavis.edu/",
    role: "Full Stack Engineer",
    years: "2023–2024",
    note: "Built a React/Django ordering platform used by 1,600+ students.",
  },
];

export const education: School[] = [
  { name: "UC Davis", href: "https://www.ucdavis.edu/", degree: "B.S. Computer Science", years: "2023–2025" },
  { name: "Diablo Valley College", href: "https://www.dvc.edu/", degree: "A.S. Computer Science", years: "2021–2023" },
  { name: "Los Medanos College", href: "https://www.losmedanos.edu/", degree: "IGETC, General Education", years: "2020–2023" },
  { name: "Antioch High School", href: "https://www.antiochschools.net/o/ahs", degree: "High School Diploma, Media Technology", years: "2016–2020" },
];

// The first PROJECTS_SHOWN are visible; the rest open with "[ + ] show N more".
export const PROJECTS_SHOWN = 3;

export const projects: Project[] = [
  { name: "Distributed File System", href: "https://github.com/Dieg0raf/ECS150-2025-Winter/tree/main/projects/project_4/gunrock_web", tech: "C++", note: "File server with its own Unix-style file system that survives crashes." },
  { name: "CaMooRa", href: "https://github.com/winzamark123/caMOOra", tech: "Next.js, tRPC", note: "Books photographers for UC Davis students and campus events." },
  { name: "Custom Web Server", href: "https://github.com/Dieg0raf/web_server", tech: "C++" },
  { name: "Gravity Forms Social Action", href: "https://github.com/Dieg0raf/Custom-Action-Plugin", tech: "PHP" },
  { name: "ContractorHub", href: "https://github.com/Dieg0raf/painting-saas", tech: "Next.js, Flask" },
  { name: "ASN Validator", href: "https://github.com/Dieg0raf/asn-validator", tech: "FastAPI, React", note: "Checks advance ship notices against Dick's Sporting Goods' supply chain rules." },
  { name: "Post Processing Pipeline", href: "https://github.com/Dieg0raf/Social-Media-Post-Processing-Pipeline", tech: "Java, Spring" },
  { name: "Redis Persistence Framework", href: "https://github.com/Dieg0raf/Redis-Persistence-Framework", tech: "Java" },
  { name: "L-Store Database", href: "https://github.com/Dieg0raf/LStore_Database", tech: "Python" },
  { name: "Wish Shell", href: "https://github.com/Dieg0raf/ECS150-2025-Winter/blob/main/projects/project_2/wish.cpp", tech: "C++" },
  { name: "Unix Utilities", href: "https://github.com/Dieg0raf/ECS150-2025-Winter/tree/main/projects/project_1", tech: "C++" },
  { name: "TCP Congestion Control", href: "https://github.com/Dieg0raf/TCP-Congestion-Control-Implementation", tech: "Python" },
  { name: "Rivas Pro Painting", href: "https://github.com/Dieg0raf/RivasProPainting-v2", tech: "Next.js, Django" },
  { name: "Calorie Tracker", href: "https://github.com/Dieg0raf/Calorie-Tracker", tech: "Django" },
  { name: "Cache Simulator", href: "https://github.com/Dieg0raf/Cache-Implementation", tech: "Logisim" },
];

export const elsewhere: Link[] = [
  { name: "Resume (PDF)", href: "/resume.pdf", peek: "resume" },
  { name: "GitHub", href: "https://github.com/dieg0raf", peek: "github" },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/diego-rafael-8668b02b1/", peek: "linkedin" },
  { name: "Email", href: "mailto:rafael2002diego@gmail.com", peek: "email" },
];
