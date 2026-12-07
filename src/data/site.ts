export const site = {
  name: "Tekendra Bhandari",
  shortName: "Tekendra",
  url: "https://tekendrabhandari.com.np",
  title: "Tekendra Bhandari — Cybersecurity, Linux & Web",
  description:
    "Tekendra Bhandari is a Computer Engineering student at Far-Western University, Nepal, focused on cybersecurity, Linux systems, networking and secure web development.",
  role: "Computer Engineering Student",
  roles: [
    "Computer Engineering Student",
    "Cybersecurity Enthusiast",
    "Linux User",
    "Lifelong Learner",
  ],
  location: {
    city: "Dhangadhi",
    region: "Kailali",
    country: "Nepal",
    label: "Dhangadhi, Kailali, Nepal",
  },
  email: "tekendraa67@gmail.com",
  social: {
    github: "https://github.com/tekendraa7",
    linkedin: "https://www.linkedin.com/in/tekendraa7",
  },
  university: "Far-Western University",
  keywords: [
    "Tekendra Bhandari",
    "cybersecurity",
    "computer engineering",
    "Far-Western University",
    "Linux",
    "networking",
    "penetration testing",
    "CSC-FWU",
    "Nepal",
    "Dhangadhi",
  ],
  // Put your CV at public/cv/Tekendra_Bhandari_CV.pdf — the download button
  // appears automatically once the file exists.
  cvPath: "/cv/Tekendra_Bhandari_CV.pdf",
} as const;

export type NavItem = { href: string; label: string };

export const nav: NavItem[] = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/portfolio", label: "Work" },
  { href: "/skills", label: "Skills" },
  { href: "/roadmap", label: "Roadmap" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export const footerNav: NavItem[] = [
  { href: "/certificates", label: "Certificates" },
  { href: "/cv", label: "CV" },
];
