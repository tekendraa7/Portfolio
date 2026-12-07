import fs from "node:fs";
import path from "node:path";
import Link from "next/link";
import { DownloadIcon } from "@/components/Icons";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { certificates } from "@/data/certificates";
import { education } from "@/data/education";
import { site } from "@/data/site";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "CV",
  description:
    "CV of Tekendra Bhandari: Computer Engineering at Far-Western University, cybersecurity and Linux focus, certifications and tools.",
  path: "/cv",
});

// Checked at build time: the download button only appears once the PDF is in public/cv/.
const hasCvFile = fs.existsSync(path.join(process.cwd(), "public", site.cvPath));

const glance = [
  { title: "Languages", body: "C, C++, Python, Bash, HTML, CSS, JavaScript" },
  { title: "Security tools", body: "Nmap, Wireshark, Metasploit, Burp Suite" },
  { title: "Dev tools", body: "VS Code, Git, GitHub, Linux command line" },
];

export default function CvPage() {
  const degree = education[0];
  const earned = certificates.filter((c) => c.file).map((c) => c.title);

  return (
    <div className="container page stack-xl">
      <JsonLd data={breadcrumbJsonLd([{ name: "CV", path: "/cv" }])} />

      <section>
        <PageHeader title="Curriculum vitae">A summary of my background. The full CV is available as a PDF.</PageHeader>

        <div className="rows glass">
          <div className="row">
            <div>
              <h2 className="row__title">{degree.title}</h2>
              <p className="row__sub">
                {degree.school}, {degree.period}
              </p>
            </div>
          </div>
          <div className="row">
            <div>
              <h2 className="row__title">Co-founder, Cyber Security Club</h2>
              <p className="row__sub">Far-Western University (CSC-FWU)</p>
            </div>
          </div>
          <div className="row">
            <div>
              <h2 className="row__title">Certifications</h2>
              <p className="row__body">{earned.join(", ")}</p>
            </div>
          </div>
          <div className="row">
            <div>
              <h2 className="row__title">Focus areas</h2>
              <p className="row__body">Cybersecurity, Linux, networking, web development. Based in {site.location.label}.</p>
            </div>
          </div>
        </div>

        <div className="hero__actions">
          {hasCvFile ? (
            <a href={site.cvPath} download className="btn btn--primary">
              <DownloadIcon />
              Download CV (PDF)
            </a>
          ) : (
            <a href={`mailto:${site.email}?subject=${encodeURIComponent("CV request")}`} className="btn btn--primary">
              Email me for my CV
            </a>
          )}
          <Link href="/certificates" className="btn btn--glass">
            View certificates
          </Link>
        </div>
      </section>

      <section aria-labelledby="glance-title">
        <div className="section-head">
          <h2 id="glance-title" className="section-title">
            At a glance
          </h2>
        </div>
        <div className="grid-4" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))" }}>
          {glance.map((item) => (
            <div key={item.title} className="panel glass">
              <h3 className="panel__title">{item.title}</h3>
              <p className="muted mt-16">{item.body}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
