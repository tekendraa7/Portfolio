"use client";

import { useState } from "react";
import { categoryLabels, type Project, type ProjectCategory } from "@/data/projects";
import { ProjectCard } from "./ProjectCard";

type Filter = "all" | ProjectCategory;

export function ProjectGrid({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<Filter>("all");
  const filters: Filter[] = ["all", ...(Object.keys(categoryLabels) as ProjectCategory[])];
  const visible = filter === "all" ? projects : projects.filter((p) => p.category === filter);

  return (
    <>
      <div className="segmented" role="group" aria-label="Filter projects">
        {filters.map((f) => (
          <button key={f} type="button" aria-pressed={filter === f} onClick={() => setFilter(f)}>
            {f === "all" ? "All" : categoryLabels[f]}
          </button>
        ))}
      </div>
      <ul className="projects" aria-live="polite">
        {visible.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </ul>
    </>
  );
}
