import { projects, type Project } from "@/content/portfolio";
import {
  ProjectCategory,
  ProjectLinks,
  ProjectPreviewFrame,
  ProjectStack,
} from "@/components/ProjectParts";

export function Projects() {
  const [wideProject, narrowProject] = projects.pair;

  return (
    <section id="projetos" className="w-full bg-canvas px-8 py-32 md:px-16">
      <div className="mx-auto max-w-[1440px]">
        <h2 className="mb-20 text-5xl font-bold leading-none tracking-monumental text-ink lg:text-6xl">
          {projects.title}
        </h2>
        <div className="space-y-28">
          <FeaturedProject project={projects.featured} />
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch gap-10">
            <ColumnProject project={wideProject} className="lg:col-span-7" />
            <ColumnProject project={narrowProject} className="lg:col-span-5" />
          </div>
          <InlineProject project={projects.inline} />
        </div>
        <p className="mt-16 text-2xl font-medium tracking-editorial text-muted">
          {projects.closingNote}
        </p>
      </div>
    </section>
  );
}

function FeaturedProject({ project }: { project: Project }) {
  return (
    <article className="w-full bg-surface">
      {project.preview && <ProjectPreviewFrame preview={project.preview} />}
      <div className="grid grid-cols-1 lg:grid-cols-12 items-end gap-8 p-10 lg:p-14">
        <div className="lg:col-span-8">
          <ProjectCategory>{project.category}</ProjectCategory>
          <h3 className="mb-4 text-3xl font-bold tracking-editorial text-ink lg:text-4xl">
            {project.name}
          </h3>
          <p className="mb-6 max-w-2xl text-lg text-muted">{project.description}</p>
          <ProjectStack stack={project.stack} />
        </div>
        <div className="flex lg:col-span-4 lg:justify-end">
          <ProjectLinks project={project} />
        </div>
      </div>
    </article>
  );
}

function ColumnProject({
  project,
  className,
}: {
  project: Project;
  className: string;
}) {
  return (
    <article
      className={`flex flex-col justify-between bg-surface p-10 lg:p-12 ${className}`}
    >
      <div>
        {project.preview && <ProjectPreviewFrame preview={project.preview} />}
        <ProjectCategory>{project.category}</ProjectCategory>
        <h3 className="mb-3 text-2xl font-bold tracking-editorial text-ink lg:text-3xl">
          {project.name}
        </h3>
        <p className="mb-6 text-base leading-relaxed text-muted">{project.description}</p>
        <ProjectStack stack={project.stack} />
      </div>
      <div className="mt-10">
        <ProjectLinks project={project} />
      </div>
    </article>
  );
}

function InlineProject({ project }: { project: Project }) {
  return (
    <article className="grid w-full grid-cols-1 lg:grid-cols-12 items-center gap-8 bg-surface p-10 lg:p-12">
      <div className="lg:col-span-8">
        <ProjectCategory>{project.category}</ProjectCategory>
        <h3 className="mb-3 text-2xl font-bold tracking-editorial text-ink lg:text-3xl">
          {project.name}
        </h3>
        <p className="mb-4 max-w-3xl text-base leading-relaxed text-muted">
          {project.description}
        </p>
        <ProjectStack stack={project.stack} />
      </div>
      <div className="flex lg:col-span-4 lg:justify-end">
        <ProjectLinks project={project} />
      </div>
    </article>
  );
}
