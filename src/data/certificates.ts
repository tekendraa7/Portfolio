export type Certificate = {
  title: string;
  issuer: string;
  /** ISO date (YYYY-MM-DD or YYYY) — used for sorting and structured data. */
  date?: string;
  dateLabel: string;
  credentialId?: string;
  summary: string;
  tags: string[];
  /** Path under /public. Only shown if set. */
  file?: string;
  status?: "in-progress";
};

export const certificates: Certificate[] = [
  {
    title: "Introduction to Bash",
    issuer: "Centri eLearning Platform",
    date: "2026-06-12",
    dateLabel: "June 12, 2026",
    credentialId: "984317030",
    summary:
      "Bash scripting and command-line programming fundamentals.",
    tags: ["Bash", "Shell scripting", "Linux"],
    file: "/certificates/introduction-to-bash.pdf",
  },
  {
    title: "Python for Cybersecurity",
    issuer: "CS4ALL",
    date: "2026-02-28",
    dateLabel: "February 28, 2026",
    summary:
      "Python applied to security tasks: automation, network scanning and data parsing.",
    tags: ["Python", "Automation"],
    file: "/certificates/python-for-cybersecurity.pdf",
  },
  {
    title: "Networking Basics",
    issuer: "Cisco Networking Academy",
    date: "2025-05-28",
    dateLabel: "May 28, 2025",
    summary:
      "TCP/IP, the OSI model, IP addressing, subnetting, routing and basic device configuration.",
    tags: ["Networking", "TCP/IP", "Routing"],
    file: "/certificates/networking.pdf",
  },
  {
    title: "Google Cybersecurity Certificate",
    issuer: "Google / Coursera",
    date: "2024",
    dateLabel: "2024",
    summary:
      "Eight courses on security fundamentals, threat analysis, SIEM tools, Python automation and incident response.",
    tags: ["SIEM", "Incident response"],
    // Add the PDF to public/certificates/ and set: file: "/certificates/google-cybersecurity.pdf"
  },
  {
    title: "Linux Essentials",
    issuer: "Linux Professional Institute",
    date: "2024",
    dateLabel: "2024",
    summary:
      "Open-source concepts, filesystem navigation, shell commands, scripting basics and system security.",
    tags: ["Linux", "Shell"],
    // Add the PDF to public/certificates/ and set: file: "/certificates/linux-essentials.pdf"
  },
  {
    title: "CompTIA Security+",
    issuer: "CompTIA",
    dateLabel: "Studying now",
    summary: "The industry-standard entry-level security certification.",
    tags: ["Security"],
    status: "in-progress",
  },
];
