export type Row = {
  name: string;
  href: string;
  suffix?: string; // plain text after the link, e.g. ", B.S. Computer Science"
  right: string;
  note?: string;
};

export const work: Row[] = [
  {
    name: "RetailReady (YC W24)",
    href: "#",
    right: "2025–now",
    note: "Full Stack Engineer. Work across our supply chain platform for brands shipping to retailers, from fulfillment to retailer EDI integrations.",
  },
  {
    name: "Trinchero Family Estates",
    href: "#",
    right: "2024–2025",
    note: "Full Stack Engineer. Built and ran 60+ winery websites on AWS, including stores serving 330k+ users.",
  },
  {
    name: "ASUCD Pantry",
    href: "#",
    right: "2023–2024",
    note: "Full Stack Engineer. Built a React/Django ordering platform used by 1,600+ students.",
  },
];

export const education: Row[] = [
  { name: "UC Davis", href: "#", suffix: ", B.S. Computer Science", right: "2023–2025" },
  { name: "Diablo Valley College", href: "#", suffix: ", A.S. Computer Science", right: "2021–2023" },
];

// First PROJECTS_SHOWN are visible; the rest sit behind "[ show N more ]".
export const PROJECTS_SHOWN = 5;

export const projects: Row[] = [
  { name: "Distributed File System", href: "https://github.com/Dieg0raf/ECS150-2025-Winter/tree/main/projects/project_4/gunrock_web", right: "C++", note: "File server with its own Unix-style file system that survives crashes." },
  { name: "CaMooRa", href: "https://camoora.io", right: "Next.js, tRPC", note: "Books photographers for UC Davis students and campus events." },
  { name: "Custom Web Server", href: "https://github.com/Dieg0raf/web_server", right: "C++" },
  { name: "Gravity Forms Social Action", href: "https://github.com/Dieg0raf/Custom-Action-Plugin", right: "PHP" },
  { name: "ContractorHub", href: "https://github.com/Dieg0raf/painting-saas", right: "Next.js, Flask" },
  { name: "ASN Validator", href: "https://github.com/Dieg0raf/asn-validator", right: "FastAPI, React", note: "Checks advance ship notices against Dick's Sporting Goods' supply chain rules." },
  { name: "Post Processing Pipeline", href: "https://github.com/Dieg0raf/Social-Media-Post-Processing-Pipeline", right: "Java, Spring" },
  { name: "Redis Persistence Framework", href: "https://github.com/Dieg0raf/Redis-Persistence-Framework", right: "Java" },
  { name: "L-Store Database", href: "https://github.com/Dieg0raf/LStore_Database", right: "Python" },
  { name: "Wish Shell", href: "https://github.com/Dieg0raf/ECS150-2025-Winter/blob/main/projects/project_2/wish.cpp", right: "C++" },
  { name: "Unix Utilities", href: "https://github.com/Dieg0raf/ECS150-2025-Winter/tree/main/projects/project_1", right: "C++" },
  { name: "TCP Congestion Control", href: "https://github.com/Dieg0raf/TCP-Congestion-Control-Implementation", right: "Python" },
  { name: "Rivas Pro Painting", href: "https://rivas-pro-painting.com", right: "Next.js, Django" },
  { name: "Calorie Tracker", href: "https://github.com/Dieg0raf/Calorie-Tracker", right: "Django" },
  { name: "Cache Simulator", href: "https://github.com/Dieg0raf/Cache-Implementation", right: "Logisim" },
];

export const elsewhere: Row[] = [
  { name: "GitHub", href: "https://github.com/dieg0raf", right: "dieg0raf" },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/diego-rafael-8668b02b1/", right: "→" },
  { name: "Email", href: "mailto:rafael2002diego@gmail.com", right: "→" },
];
