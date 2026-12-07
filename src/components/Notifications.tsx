import Image from "next/image";
import { phases } from "@/data/roadmap";
import { currentlyLearning } from "@/data/skills";
import { BookIcon, RouteIcon } from "./Icons";

/**
 * The hero's signature element: a stack of macOS-style glass notifications
 * built from live site data. They slide in once on load (CSS only).
 */
export function Notifications() {
  const currentIndex = phases.findIndex((p) => p.status === "current");
  const current = phases[currentIndex];

  return (
    <ol className="notifications" aria-label="What I'm up to">
      {current && (
        <li className="notification">
          <span className="notification__icon notification__icon--roadmap">
            <RouteIcon />
          </span>
          <div>
            <div className="notification__top">
              <span>Roadmap</span>
              <span>now</span>
            </div>
            <p className="notification__title">
              Phase {currentIndex + 1} of {phases.length}: {current.title.toLowerCase()}
            </p>
            <p className="notification__body">OWASP Top 10, Burp Suite, Metasploit and CTF practice.</p>
          </div>
        </li>
      )}

      <li className="notification">
        <span className="notification__icon notification__icon--learning">
          <BookIcon />
        </span>
        <div>
          <div className="notification__top">
            <span>Learning</span>
            <span>this term</span>
          </div>
          <p className="notification__title">{currentlyLearning[0]}</p>
          <p className="notification__body">Also {currentlyLearning.slice(1, 4).join(", ").toLowerCase()}.</p>
        </div>
      </li>

      <li className="notification">
        <span className="notification__icon">
          <Image src="/images/profile.jpeg" alt="" width={44} height={44} />
        </span>
        <div>
          <div className="notification__top">
            <span>Tekendra</span>
            <span>Dhangadhi</span>
          </div>
          <p className="notification__title">Open to internships</p>
          <p className="notification__body">Also happy to collaborate on security tools and open-source projects.</p>
        </div>
      </li>
    </ol>
  );
}
