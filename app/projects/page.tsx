import Link from "next/link";
import ProjectCard from "../components/project-card";
import { projects } from "../../data/projects";

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-16">
        <Link
          href="/#home"
          className="inline-flex items-center gap-2 text-sm font-medium text-muted transition hover:text-primary"
        >
          <span aria-hidden="true">←</span> Back to home
        </Link>

        <header className="mt-12 max-w-3xl sm:mt-16">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
            Portfolio · Selected work
          </p>
          <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
            Projects I’ve worked on
          </h1>
          <p className="mt-5 text-lg leading-8 text-muted">
            A collection of mobile and web products across restaurant
            operations, e-commerce, entertainment, travel, logistics, and
            business management. Each project includes a short overview, key
            screens, and the technologies used.
          </p>
          <p className="mt-5 text-sm font-medium text-muted">
            {projects.length} projects <span aria-hidden="true">·</span> Mobile
            and web
          </p>
        </header>

        <section aria-label="Project list" className="mt-10 sm:mt-14">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
