export type PhaseStatus = "done" | "current" | "next";

export type Phase = {
  title: string;
  body: string;
  status: PhaseStatus;
};

export const phases: Phase[] = [
  {
    title: "Foundations",
    body: "Linux basics, the command line, file systems, permissions and first Bash scripts. The base everything else rests on.",
    status: "done",
  },
  {
    title: "Networking essentials",
    body: "The TCP/IP stack, the OSI model, DNS, HTTP/HTTPS, subnetting, packet capture in Wireshark and basic troubleshooting.",
    status: "done",
  },
  {
    title: "Programming for security",
    body: "Python for automation, C/C++ systems programming and Bash for security tooling. Writing tools rather than only using them.",
    status: "done",
  },
  {
    title: "Security concepts and tools",
    body: "OWASP Top 10, Nmap, Metasploit, Burp Suite basics, vulnerability assessment, ethical hacking principles and CTF challenges.",
    status: "current",
  },
  {
    title: "Certifications and specialization",
    body: "CompTIA Security+ and CEH, then deeper specialization in either penetration testing or blue-team defence.",
    status: "next",
  },
  {
    title: "Professional career",
    body: "Internships, bug bounty programs, open-source contributions and a full-time role as a security engineer or penetration tester.",
    status: "next",
  },
];

export const statusLabel: Record<PhaseStatus, string> = {
  done: "Completed",
  current: "In progress",
  next: "Upcoming",
};

export type ResourceGroup = { title: string; links: { label: string; href: string }[] };

export const resources: ResourceGroup[] = [
  {
    title: "Linux",
    links: [
      { label: "LinuxCommand.org", href: "https://linuxcommand.org" },
      { label: "OverTheWire: Bandit", href: "https://overthewire.org/wargames/bandit/" },
      { label: "Bash Beginners Guide", href: "https://tldp.org/LDP/Bash-Beginners-Guide/html/" },
    ],
  },
  {
    title: "Networking",
    links: [
      { label: "Cisco NetAcad", href: "https://www.netacad.com" },
      { label: "Professor Messer", href: "https://www.professormesser.com" },
      { label: "TryHackMe", href: "https://tryhackme.com" },
    ],
  },
  {
    title: "Security",
    links: [
      { label: "Hack The Box", href: "https://www.hackthebox.com" },
      { label: "OWASP", href: "https://owasp.org" },
      { label: "TryHackMe", href: "https://tryhackme.com" },
    ],
  },
  {
    title: "Certifications",
    links: [
      { label: "Google Cybersecurity", href: "https://grow.google/certificates/cybersecurity/" },
      { label: "CompTIA Security+", href: "https://www.comptia.org/certifications/security" },
      { label: "EC-Council CEH", href: "https://www.eccouncil.org/train-certify/certified-ethical-hacker-ceh/" },
    ],
  },
];
