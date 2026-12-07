import { ExternalIcon } from "@/components/Icons";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { certificates } from "@/data/certificates";
import { site } from "@/data/site";
import { absoluteUrl, breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Certificates",
  description:
    "Certificates earned by Tekendra Bhandari, including Cisco Networking Basics, Introduction to Bash and Python for Cybersecurity.",
  path: "/certificates",
});

export default function CertificatesPage() {
  const earned = certificates.filter((c) => c.status !== "in-progress");
  const credentials = earned.map((c) => ({
    "@context": "https://schema.org",
    "@type": "EducationalOccupationalCredential",
    name: c.title,
    credentialCategory: "certificate",
    recognizedBy: { "@type": "Organization", name: c.issuer },
    ...(c.date ? { dateCreated: c.date } : {}),
    ...(c.file ? { url: absoluteUrl(c.file) } : {}),
    about: { "@type": "Person", name: site.name, url: site.url },
  }));

  return (
    <div className="container page">
      <JsonLd data={[breadcrumbJsonLd([{ name: "Certificates", path: "/certificates" }]), ...credentials]} />
      <PageHeader title="Certificates">Courses and certifications I&apos;ve completed, and the one I&apos;m working on.</PageHeader>

      <ul className="rows glass">
        {certificates.map((cert) => (
          <li key={cert.title} className="row">
            <div>
              <h2 className="row__title">{cert.title}</h2>
              <p className="row__sub">
                {cert.issuer}
                {cert.credentialId ? `, credential ID ${cert.credentialId}` : ""}
              </p>
              <p className="row__body">{cert.summary}</p>
              <ul className="chips">
                {cert.tags.map((tag) => (
                  <li key={tag} className="chip">
                    {tag}
                  </li>
                ))}
              </ul>
            </div>
            <div className="row__aside">
              {cert.status === "in-progress" ? (
                <span className="badge badge--live">{cert.dateLabel}</span>
              ) : (
                <span className="muted">{cert.dateLabel}</span>
              )}
              {cert.file && (
                <a className="text-link" href={cert.file} target="_blank" rel="noopener noreferrer">
                  View certificate <ExternalIcon width={12} height={12} style={{ display: "inline", verticalAlign: "-1px" }} />
                </a>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
