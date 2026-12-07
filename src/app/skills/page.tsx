import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { currentlyLearning, familiarWith, skillGroups } from "@/data/skills";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Skills",
  description:
    "Tekendra Bhandari's skills: C, C++, Python and Bash, Linux, networking, Nmap and Wireshark, plus web development with HTML, CSS and JavaScript.",
  path: "/skills",
});

export default function SkillsPage() {
  return (
    <div className="container page stack-xl">
      <JsonLd data={breadcrumbJsonLd([{ name: "Skills", path: "/skills" }])} />

      <section>
        <PageHeader title="Skills">The languages, tools and disciplines I work with, and how far along I am with each.</PageHeader>
        <div className="grid-2">
          {skillGroups.map((group) => (
            <section key={group.title} className="panel glass" aria-labelledby={`skills-${group.title}`}>
              <h2 id={`skills-${group.title}`} className="panel__title">
                {group.title}
              </h2>
              <p className="panel__blurb">{group.blurb}</p>
              <ul className="meters">
                {group.skills.map((skill) => (
                  <li key={skill.name}>
                    <div className="meter__row">
                      <span>{skill.name}</span>
                      <span>{skill.level}%</span>
                    </div>
                    <div
                      className="meter__track"
                      role="meter"
                      aria-label={`${skill.name} proficiency`}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-valuenow={skill.level}
                    >
                      <div className="meter__fill" style={{ width: `${skill.level}%` }} />
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </section>

      <section className="grid-2">
        <div className="panel glass">
          <h2 className="panel__title">Also familiar with</h2>
          <ul className="chips mt-24">
            {familiarWith.map((item) => (
              <li key={item} className="chip">
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="panel glass">
          <h2 className="panel__title">Currently learning</h2>
          <ul className="chips mt-24">
            {currentlyLearning.map((item) => (
              <li key={item} className="badge badge--live">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
