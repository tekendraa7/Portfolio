export type ProjectCategory = "web" | "security" | "tools";

export type Project = {
  slug: string;
  title: string;
  summary: string;
  category: ProjectCategory;
  stack: string[];
  featured?: boolean;
  status?: "in-progress";
  /** Leave undefined until the repository is public. */
  repo?: string;
  live?: string;
};

export const categoryLabels: Record<ProjectCategory, string> = {
  web: "Web",
  security: "Security",
  tools: "Tools",
};

export const projects: Project[] = [
  {
    slug: "csc-fwu",
    title: "Cyber Security Club website (CSC-FWU)",
    summary:
      "The official website for the Cyber Security Club at Far-Western University, with club information, events, resources and a member showcase.",
    category: "web",
    stack: ["HTML", "CSS", "JavaScript", "GitHub Pages"],
    featured: true,
    repo: "https://github.com/sharppankaj/CSC-FWU",
  },
  {
    slug: "network-scanner",
    title: "Network scanner script",
    summary:
      "A Bash utility built around Nmap that automates common recon tasks: host discovery, port scanning, service detection and report generation.",
    category: "security",
    stack: ["Bash", "Nmap", "Linux"],
  },
  {
    slug: "packet-analyzer",
    title: "Packet analyzer",
    summary:
      "A Python tool using Scapy for live packet capture. It breaks traffic down by protocol, flags suspicious patterns and exports data for later review.",
    category: "tools",
    stack: ["Python", "Scapy", "Wireshark"],
  },
  {
    slug: "password-analyzer",
    title: "Password strength analyzer",
    summary:
      "A command-line tool in C that scores passwords with entropy calculations, dictionary checks and pattern detection.",
    category: "security",
    stack: ["C", "Linux"],
  },
  {
    slug: "portfolio",
    title: "This portfolio",
    summary:
      "Built with Next.js and TypeScript, statically rendered for speed and search, and deployed on Vercel.",
    category: "web",
    stack: ["Next.js", "TypeScript", "Vercel"],
    repo: "https://github.com/tekendraa7/Portfolio",
    live: "https://tekendrabhandari.com.np",
  },
  {
    slug: "ctf-platform",
    title: "CTF write-up platform",
    summary:
      "In progress: a place to publish CTF write-ups, alongside a Linux hardening checklist tool.",
    category: "tools",
    stack: ["Next.js", "Linux"],
    status: "in-progress",
  },
];
