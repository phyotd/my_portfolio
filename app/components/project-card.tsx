import Image from "next/image";

export interface Project {
  title: string;
  category: string;
  summary: string;
  description: string;
  technologies: string[];
  screenshots: string[];
  slug: string;
}

export default function ProjectCard({
  project,
  horizontal = false,
}: {
  project: Project;
  horizontal?: boolean;
}) {
  return (
    <article
      className={`group overflow-hidden rounded-2xl border border-border bg-background transition-all duration-300 hover:border-primary/60 hover:shadow-xl ${
        horizontal ? "flex w-full flex-row" : "hover:-translate-y-1"
      }`}
    >
      {/* Actual application screenshots */}
      <div className={`p-3 ${horizontal ? "flex w-2/5 shrink-0" : ""}`}>
        <div
          className={`grid aspect-16/10 grid-cols-[1.6fr_1fr] gap-2 overflow-hidden rounded-xl bg-muted ${
            horizontal ? "h-full w-full" : ""
          }`}
        >
          <div className="relative overflow-hidden">
            <Image
              src={project.screenshots[0]}
              alt={`${project.title} main screenshot`}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
            />
          </div>

          <div className="grid grid-rows-2 gap-2 min-h-0">
            {project.screenshots.slice(1, 3).map((image, index) => (
              <div key={image} className="relative overflow-hidden">
                <Image
                  src={image}
                  alt={`${project.title} screenshot ${index + 2}`}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Project information */}
      <div
        className={`px-5 pb-6 pt-2 ${horizontal ? "min-w-0 flex-1 py-6" : ""}`}
      >
        <span className="inline-flex rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
          {project.category}
        </span>

        <h3 className="mt-3 text-xl font-semibold tracking-tight text-foreground">
          {project.title}
        </h3>

        <p className="mt-2 font-medium leading-6 text-foreground">
          {project.summary}
        </p>
        <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
          {project.description}
        </p>

        <div className="mt-5 flex flex-wrap gap-2" aria-label="Technologies">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-border bg-background px-2.5 py-1 text-xs text-muted"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}
