import Link from "next/link";
import { SocialLinks } from "@/components/Footer";
import { Notifications } from "@/components/Notifications";
import { ProjectCard } from "@/components/ProjectCard";
import { interests } from "@/data/education";
import { projects } from "@/data/projects";
import { phases } from "@/data/roadmap";
import { currentlyLearning } from "@/data/skills";
import { site } from "@/data/site";

export default function HomePage() {
  const selected = projects.filter((p) => p.status !== "in-progress").slice(0, 3);
  const currentIndex = phases.findIndex((p) => p.status === "current");
  const current = phases[currentIndex];

  return (
    <div className="container page stack-xl">
      <section className="hero" aria-labelledby="hero-name">
        <div>
          <h1 id="hero-name" className="hero__name">
            <span>Tekendra</span>
            <span>Bhandari</span>
          </h1>
          <p className="hero__intro">
            <strong>Computer Engineering student</strong> at {site.university}, learning how systems break so I can
            help defend them. Linux, networking and secure web, from {site.location.city}, Nepal.
          </p>
          <div className="hero__actions">
            <Link href="/portfolio" className="btn btn--primary">
              See my work
            </Link>
            <Link href="/contact" className="btn btn--glass">
              Get in touch
            </Link>
            <SocialLinks className="hero__socials" />
          </div>
        </div>
        <Notifications />
      </section>

      <section aria-labelledby="focus-title">
        <div className="section-head">
          <h2 id="focus-title" className="section-title">
            What I work on
          </h2>
          <Link href="/skills" className="text-link">
            All skills
          </Link>
        </div>
        <div className="focus glass">
          {interests.map((item) => (
            <div key={item.title} className="focus__item">
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="work-title">
        <div className="section-head">
          <h2 id="work-title" className="section-title">
            Selected work
          </h2>
          <Link href="/portfolio" className="text-link">
            All projects
          </Link>
        </div>
        <ul className="projects" style={{ marginTop: 0 }}>
          {selected.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </ul>
      </section>

      {current && (
        <section aria-labelledby="now-title">
          <div className="section-head">
            <h2 id="now-title" className="section-title">
              Right now
            </h2>
            <Link href="/roadmap" className="text-link">
              Full roadmap
            </Link>
          </div>
          <div className="now glass">
            <div className="now__main">
              <span className="badge badge--live">
                Phase {currentIndex + 1} of {phases.length}
              </span>
              <p className="now__phase">{current.title}</p>
              <p className="now__body">{current.body}</p>
              <div className="now__progress" aria-hidden="true">
                {phases.map((p) => (
                  <span key={p.title} data-state={p.status} />
                ))}
              </div>
            </div>
            <div className="now__side">
              <h3>Currently learning</h3>
              <ul role="list">
                {currentlyLearning.map((topic) => (
                  <li key={topic}>{topic}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      <section className="cta glass" aria-labelledby="cta-title">
        <div>
          <h2 id="cta-title">Looking for an intern or a collaborator?</h2>
          <p>I reply to every message within two days.</p>
        </div>
        <Link href="/contact" className="btn btn--primary">
          Get in touch
        </Link>
      </section>
    </div>
  );
}
