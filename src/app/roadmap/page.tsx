import { ExternalIcon } from "@/components/Icons";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { phases, resources, statusLabel } from "@/data/roadmap";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Cybersecurity roadmap",
  description:
    "A six-phase cybersecurity learning roadmap, from Linux and networking foundations to certifications like Security+ and CEH, with free resources for each stage.",
  path: "/roadmap",
});

const badgeClass = { done: "badge badge--done", current: "badge badge--live", next: "badge badge--quiet" } as const;

export default function RoadmapPage() {
  return (
    <div className="container page stack-xl">
      <JsonLd data={breadcrumbJsonLd([{ name: "Roadmap", path: "/roadmap" }])} />

      <section>
        <PageHeader title="Roadmap">
          Six phases from the foundations to a professional security career, and where I am on the way.
        </PageHeader>
        <ol className="timeline">
          {phases.map((phase, i) => (
            <li key={phase.title} className="timeline__item glass" data-state={phase.status}>
              <span className="timeline__marker" data-state={phase.status} aria-hidden="true">
                {i + 1}
              </span>
              <div className="timeline__head">
                <h2 className="timeline__title">
                  <span className="sr-only">Phase {i + 1}: </span>
                  {phase.title}
                </h2>
                <span className={badgeClass[phase.status]}>{statusLabel[phase.status]}</span>
              </div>
              <p className="timeline__body">{phase.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="resources-title">
        <div className="section-head">
          <div>
            <h2 id="resources-title" className="section-title">
              Free resources I recommend
            </h2>
            <p className="section-lede mt-16">Where I learned most of the above, at no cost.</p>
          </div>
        </div>
        <div className="grid-4">
          {resources.map((group) => (
            <div key={group.title} className="panel glass">
              <h3 className="panel__title">{group.title}</h3>
              <ul className="link-list">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <a href={link.href} target="_blank" rel="noopener noreferrer">
                      {link.label}
                      <ExternalIcon />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
