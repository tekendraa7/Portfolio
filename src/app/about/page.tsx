import Image from "next/image";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { education, interests } from "@/data/education";
import { site } from "@/data/site";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About",
  description:
    "Tekendra Bhandari is a Computer Engineering student at Far-Western University and co-founder of its Cyber Security Club (CSC-FWU).",
  path: "/about",
  type: "profile",
});

export default function AboutPage() {
  return (
    <div className="container page stack-xl">
      <JsonLd data={breadcrumbJsonLd([{ name: "About", path: "/about" }])} />

      <section>
        <PageHeader title="About me" />
        <div className="about">
          <div className="prose-lg">
            <p>
              I&apos;m a Computer Engineering student at Far-Western University in Nepal, drawn to cybersecurity, Linux,
              networking and the web. I learn by doing: every project and CTF challenge teaches me something new.
            </p>
            <p>
              It started with curiosity about how systems work under the hood. That turned into a love for Linux, which
              led me into networking and, eventually, security. Today I focus on understanding how systems are
              compromised so they can be better defended.
            </p>
            <p>
              I co-founded the Cyber Security Club at Far-Western University (CSC-FWU) to build a community of
              security-minded engineers, and I share what I learn through blog posts, workshop talks and open-source
              projects.
            </p>
            <p>
              My goal is to work as a security engineer or penetration tester. I&apos;m always open to collaboration,
              mentorship and new challenges.
            </p>
            <div className="hero__actions">
              <Link href="/portfolio" className="btn btn--primary">
                See my work
              </Link>
              <Link href="/cv" className="btn btn--glass">
                View CV
              </Link>
            </div>
          </div>

          <aside className="profile-card glass" aria-label="Contact details">
            <Image
              className="profile-card__photo"
              src="/images/profile.jpeg"
              alt="Portrait of Tekendra Bhandari"
              width={400}
              height={400}
              priority
            />
            <dl>
              <div>
                <dt>Email</dt>
                <dd>
                  <a href={`mailto:${site.email}`}>{site.email}</a>
                </dd>
              </div>
              <div>
                <dt>GitHub</dt>
                <dd>
                  <a href={site.social.github} target="_blank" rel="noopener noreferrer me">
                    github.com/tekendraa7
                  </a>
                </dd>
              </div>
              <div>
                <dt>Based in</dt>
                <dd>{site.location.label}</dd>
              </div>
            </dl>
          </aside>
        </div>
      </section>

      <section aria-labelledby="education-title">
        <div className="section-head">
          <h2 id="education-title" className="section-title">
            Education
          </h2>
        </div>
        <ol className="timeline">
          {education.map((item, i) => (
            <li key={item.title} className="timeline__item glass">
              <span className="timeline__marker" data-state={i === 0 ? "current" : "done"} aria-hidden="true" />
              <div className="timeline__head">
                <h3 className="timeline__title">{item.title}</h3>
                <span className="muted">{item.period}</span>
              </div>
              <p className="timeline__sub">
                {item.school}, {item.place}
              </p>
              <p className="timeline__body">{item.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="interests-title">
        <div className="section-head">
          <h2 id="interests-title" className="section-title">
            Career interests
          </h2>
        </div>
        <div className="grid-2">
          {interests.map((item) => (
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
