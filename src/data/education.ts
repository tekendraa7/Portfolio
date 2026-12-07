export type Education = {
  title: string;
  school: string;
  place: string;
  period: string;
  body: string;
};

export const education: Education[] = [
  {
    title: "Bachelor in Computer Engineering",
    school: "Far-Western University, School of Engineering",
    place: "Mahendranagar, Kanchanpur",
    period: "2025 – present",
    body: "Focus on networking, systems programming and cybersecurity. Co-founder of the Cyber Security Club (CSC-FWU).",
  },
  {
    title: "+2 Science",
    school: "Kailali Multiple Campus",
    place: "Dhangadhi, Kailali",
    period: "2021 – 2024",
    body: "Science stream, where my interest in computer science and mathematics took hold.",
  },
  {
    title: "Secondary Education Examination (SEE)",
    school: "Shree Siddhanath Secondary School",
    place: "Dhangadhi, Kailali",
    period: "2018 – 2020",
    body: "Nepal's national secondary board examination.",
  },
];

export const interests = [
  { title: "Cybersecurity", body: "Penetration testing, threat analysis, secure development" },
  { title: "Linux systems", body: "System administration, shell scripting, kernel basics" },
  { title: "Networking", body: "TCP/IP, packet analysis, network security" },
  { title: "Web development", body: "Clean, secure and fast web applications" },
];
