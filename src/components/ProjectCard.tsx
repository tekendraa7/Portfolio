import { categoryLabels, type Project } from "@/data/projects";
import { ExternalIcon } from "./Icons";

export function ProjectCard({ project }: { project: Project }) {
  const pending = project.status === "in-progress";
  const className = [
    "project glass",
    project.featured ? "project--featured" : "",
    pending ? "project--pending" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <li className={className}>
      <div>
        <div className="project__meta">
          <span>{categoryLabels[project.category]}</span>
          {project.featured && <span className="badge badge--done">Featured</span>}
          {pending && <span className="badge badge--live">In progress</span>}
        </div>
        <h3 className="project__title mt-16">{project.title}</h3>
        <p className="project__summary mt-16">{project.summary}</p>
      </div>

      <div className="project__foot">
        <ul className="chips" aria-label="Built with">
          {project.stack.map((tech) => (
            <li key={tech} className="chip">
              {tech}
            </li>
          ))}
        </ul>
        {(project.repo || project.live) && (
          <div className="project__links">
            {project.repo && (
              <a className="text-link" href={project.repo} target="_blank" rel="noopener noreferrer">
                Source code <ExternalIcon width={12} height={12} style={{ display: "inline", verticalAlign: "-1px" }} />
              </a>
            )}
            {project.live && (
              <a className="text-link" href={project.live} target="_blank" rel="noopener noreferrer">
                Visit site <ExternalIcon width={12} height={12} style={{ display: "inline", verticalAlign: "-1px" }} />
              </a>
            )}
          </div>
        )}
      </div>
    </li>
  );
}
