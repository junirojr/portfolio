import { ProjectStack } from "@/components/ProjectParts";
import { experience, type JobProject } from "@/content/portfolio";

export function Experience() {
  return (
    <section id="experiencia" className="w-full bg-surface px-8 py-32 md:px-16">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-16 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 className="text-5xl font-bold leading-none tracking-monumental text-ink lg:text-6xl">
            {experience.title}
          </h2>
          <p className="mt-6 max-w-xs text-base text-muted">{experience.summary}</p>
        </div>
        <ol className="space-y-20 lg:col-span-8">
          {experience.jobs.map((job) => (
            <li key={job.company} className="grid grid-cols-1 items-baseline gap-2 md:grid-cols-12 md:gap-6">
              <p className="font-mono text-xs uppercase tracking-wider text-muted md:col-span-4">
                {job.period}
              </p>
              <div className="md:col-span-8">
                <h3 className="text-2xl font-bold tracking-editorial text-ink">{job.role}</h3>
                <p className="mb-4 mt-1 text-base font-medium text-ink/80">{job.company}</p>
                <p className="text-base leading-relaxed text-muted">{job.summary}</p>
                {job.projects && <JobProjects projects={job.projects} />}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function JobProjects({ projects }: { projects: JobProject[] }) {
  return (
    <ul className="mt-10 space-y-3">
      {projects.map((project) => (
        <li key={project.name} className="bg-canvas p-6 md:p-8">
          <h4 className="mb-2 text-lg font-semibold tracking-editorial text-ink">
            {project.name}
          </h4>
          <p className="mb-4 text-base leading-relaxed text-muted">{project.description}</p>
          <ProjectStack stack={project.stack} />
        </li>
      ))}
    </ul>
  );
}
