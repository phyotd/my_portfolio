import Link from "next/link";
import ProjectCard from "./project-card";
import { projects } from "../../data/projects";

export default function SelectedProjects() {
  return (
    <section id="projects" className="py-10">
      {/* Section heading */}
      <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-slate-500">MY WORK</p>
          <h2 className="text-2xl md:text-3xl font-bold text-primary">
            Selected Projects
          </h2>
          <p className="text-slate-500 mt-2">Some projects I have worked on.</p>
        </div>
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 rounded-lg border border-border px-4 py-2 text-sm font-semibold text-foreground transition hover:border-primary hover:text-primary"
        >
          View all projects <span aria-hidden="true">→</span>
        </Link>
      </div>
      {/* Project cards */}
      <div className="flex w-full flex-col gap-6">
        {projects.slice(0, 3).map((project) => (
          <ProjectCard project={project} horizontal key={project.slug} />
        ))}
      </div>
    </section>
  );
}
