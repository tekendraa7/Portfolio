import Link from "next/link";
import { footerNav, nav, site } from "@/data/site";
import { GitHubIcon, LinkedInIcon, MailIcon } from "./Icons";

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div>
          <p className="footer__name">{site.name}</p>
          <p className="footer__small">
            {site.location.label}. © {new Date().getFullYear()}
          </p>
        </div>

        <nav aria-label="Footer">
          <ul className="footer__links">
            {[...nav.slice(1), ...footerNav].map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <SocialLinks />
      </div>
    </footer>
  );
}

export function SocialLinks({ className = "footer__socials" }: { className?: string }) {
  return (
    <div className={className}>
      <a className="icon-btn" href={site.social.github} target="_blank" rel="noopener noreferrer me" aria-label="GitHub">
        <GitHubIcon />
      </a>
      <a className="icon-btn" href={site.social.linkedin} target="_blank" rel="noopener noreferrer me" aria-label="LinkedIn">
        <LinkedInIcon />
      </a>
      <a className="icon-btn" href={`mailto:${site.email}`} aria-label={`Email ${site.email}`}>
        <MailIcon />
      </a>
    </div>
  );
}
