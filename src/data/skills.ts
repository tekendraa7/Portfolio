export type Skill = { name: string; level: number };
export type SkillGroup = { title: string; blurb: string; skills: Skill[] };

export const skillGroups: SkillGroup[] = [
  {
    title: "Programming",
    blurb: "Languages I write code in",
    skills: [
      { name: "Bash", level: 80 },
      { name: "C", level: 75 },
      { name: "Python", level: 70 },
      { name: "C++", level: 65 },
    ],
  },
  {
    title: "Security",
    blurb: "Concepts and tools I use",
    skills: [
      { name: "Linux", level: 82 },
      { name: "Nmap", level: 72 },
      { name: "Networking", level: 70 },
      { name: "Wireshark", level: 68 },
    ],
  },
  {
    title: "Web",
    blurb: "Front-end and static sites",
    skills: [
      { name: "HTML", level: 90 },
      { name: "CSS", level: 85 },
      { name: "JavaScript", level: 72 },
    ],
  },
  {
    title: "Everyday tools",
    blurb: "What I work in daily",
    skills: [
      { name: "VS Code", level: 88 },
      { name: "GitHub", level: 80 },
      { name: "Git", level: 78 },
    ],
  },
];

export const familiarWith = [
  "TCP/IP",
  "OSI model",
  "Kali Linux",
  "Ubuntu",
  "Metasploit",
  "Burp Suite",
  "VirtualBox",
  "DNS",
  "HTTP/HTTPS",
  "SQL",
  "OpenSSH",
  "Firewalls",
  "OWASP Top 10",
  "Markdown",
  "Vercel",
];

export const currentlyLearning = [
  "Malware analysis",
  "Python for security",
  "Web application security",
  "Cloud security basics",
  "Cryptography",
];
