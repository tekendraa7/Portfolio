import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { ProjectGrid } from "@/components/ProjectGrid";
import { projects } from "@/data/projects";
import { absoluteUrl, breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Projects",
  description:
    "Projects by Tekendra Bhandari: a network scanner in Bash, a Scapy packet analyzer, a password strength analyzer in C and the CSC-FWU club website.",
  path: "/portfolio",
});

export default function PortfolioPage() {
  const itemList = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Projects by Tekendra Bhandari",
    itemListElement: projects
      .filter((p) => p.status !== "in-progress")
      .map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: {
          "@type": "CreativeWork",
          name: p.title,
          description: p.summary,
          keywords: p.stack.join(", "),
          ...(p.repo ? { url: p.repo } : { url: absoluteUrl(`/portfolio#${p.slug}`) }),
          author: { "@id": absoluteUrl("/#person") },
        },
      })),
  };

  return (
    <div className="container page">
      <JsonLd data={[breadcrumbJsonLd([{ name: "Projects", path: "/portfolio" }]), itemList]} />
      <PageHeader title="Projects">
        Things I&apos;ve designed and built, from security tools to web applications.
      </PageHeader>
      <ProjectGrid projects={projects} />
    </div>
  );
}
