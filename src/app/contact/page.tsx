import { ContactForm } from "@/components/ContactForm";
import { GitHubIcon, LinkedInIcon, MailIcon, PinIcon } from "@/components/Icons";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { site } from "@/data/site";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact",
  description:
    "Contact Tekendra Bhandari about internships, collaborations or security projects. Based in Dhangadhi, Nepal; replies within two days.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div className="container page">
      <JsonLd
        data={[
          breadcrumbJsonLd([{ name: "Contact", path: "/contact" }]),
          {
            "@context": "https://schema.org",
            "@type": "ContactPage",
            url: `${site.url}/contact`,
            about: { "@id": `${site.url}/#person` },
          },
        ]}
      />
      <PageHeader title="Get in touch">
        I&apos;m open to internships, collaborations, mentorship and interesting projects. I reply within two days.
      </PageHeader>

      <div className="contact">
        <div className="panel glass">
          <span className="badge badge--live">Available for opportunities</span>
          <ul className="contact-list">
            <li>
              <a href={`mailto:${site.email}`}>
                <MailIcon />
                <div>
                  <small>Email</small>
                  <span>{site.email}</span>
                </div>
              </a>
            </li>
            <li>
              <a href={site.social.linkedin} target="_blank" rel="noopener noreferrer me">
                <LinkedInIcon />
                <div>
                  <small>LinkedIn</small>
                  <span>in/tekendraa7</span>
                </div>
              </a>
            </li>
            <li>
              <a href={site.social.github} target="_blank" rel="noopener noreferrer me">
                <GitHubIcon />
                <div>
                  <small>GitHub</small>
                  <span>tekendraa7</span>
                </div>
              </a>
            </li>
            <li>
              <div>
                <PinIcon />
                <div>
                  <small>Location</small>
                  <span>{site.location.label}</span>
                </div>
              </div>
            </li>
          </ul>
        </div>

        <div className="panel glass">
          <h2 className="panel__title">Send a message</h2>
          <div className="mt-24">
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  );
}
