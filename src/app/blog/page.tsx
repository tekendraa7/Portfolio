import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { formatDate, getAllPosts } from "@/lib/blog";
import { absoluteUrl, breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { site } from "@/data/site";

export const metadata = pageMetadata({
  title: "Blog",
  description:
    "Tutorials and learning notes by Tekendra Bhandari on Linux, networking, cybersecurity tools like Nmap and Wireshark, and web development.",
  path: "/blog",
});

export default function BlogPage() {
  const posts = getAllPosts();
  const published = posts.filter((p) => !p.draft);

  const blogLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: `${site.name}'s blog`,
    url: absoluteUrl("/blog"),
    author: { "@id": `${site.url}/#person` },
    blogPost: published.map((p) => ({
      "@type": "BlogPosting",
      headline: p.title,
      url: absoluteUrl(`/blog/${p.slug}`),
      datePublished: p.date,
    })),
  };

  return (
    <div className="container page">
      <JsonLd data={[breadcrumbJsonLd([{ name: "Blog", path: "/blog" }]), blogLd]} />
      <PageHeader title="Blog">Tutorials and learning notes on Linux, networking, security tools and the web.</PageHeader>

      {posts.length === 0 ? (
        <p className="muted">No posts yet.</p>
      ) : (
        <ul className="rows glass">
          {posts.map((post) => {
            const content = (
              <>
                <div>
                  <h2 className="row__title">{post.title}</h2>
                  <p className="row__sub">
                    {post.category}
                    {post.draft ? "" : `, ${post.readingMinutes} min read`}
                  </p>
                  <p className="row__body">{post.description}</p>
                </div>
                <div className="row__aside">
                  {post.draft ? (
                    <span className="badge badge--quiet">Coming soon</span>
                  ) : (
                    <time className="muted" dateTime={post.date}>
                      {formatDate(post.date)}
                    </time>
                  )}
                </div>
              </>
            );
            return (
              <li key={post.slug}>
                {post.draft ? (
                  <div className="row">{content}</div>
                ) : (
                  <Link href={`/blog/${post.slug}`} className="row">
                    {content}
                  </Link>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
