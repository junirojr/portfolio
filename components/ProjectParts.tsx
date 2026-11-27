import Image from "next/image";
import type { Project, ProjectPreview } from "@/content/portfolio";
import { withBasePath } from "@/lib/site";

export function ProjectCategory({ children }: { children: string }) {
  return (
    <span className="mb-3 block font-mono text-xs uppercase tracking-widest text-muted">
      {children}
    </span>
  );
}

export function ProjectStack({ stack }: { stack: string[] }) {
  return (
    <p className="font-mono text-xs text-ink/70 lg:text-sm">{stack.join(" · ")}</p>
  );
}

export function ProjectLinks({ project }: { project: Project }) {
  return (
    <div className="flex items-center gap-8 text-sm font-bold uppercase tracking-wide">
      {project.liveUrl && (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-ink transition-colors hover:text-accent"
        >
          Ver projeto
          <span className="sr-only"> {project.name}</span>
        </a>
      )}
      {project.codeUrl && (
        <a
          href={project.codeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-muted transition-colors hover:text-ink"
        >
          Código
          <span className="sr-only"> de {project.name}</span>
        </a>
      )}
      {!project.codeUrl && <span className="text-muted">Código privado</span>}
    </div>
  );
}

export function ProjectPreviewFrame({ preview }: { preview: ProjectPreview }) {
  if (preview.kind === "image") {
    return (
      <div className="relative aspect-[21/9] w-full overflow-hidden bg-canvas">
        <Image
          src={withBasePath(preview.src)}
          alt={preview.alt}
          fill
          sizes="(min-width: 1440px) 1312px, 100vw"
          className="object-cover"
        />
      </div>
    );
  }

  return (
    <pre className="mb-8 flex aspect-[16/9] w-full flex-col justify-between overflow-hidden whitespace-pre-wrap bg-canvas p-6 font-mono text-xs md:p-8">
      <code className="font-medium text-accent">{preview.title}</code>
      <code className="space-y-1.5 text-muted">
        {preview.lines.map((line) => (
          <span key={line} className="block">
            {line}
          </span>
        ))}
        <span className="block pt-2 text-ink/80">{preview.footnote}</span>
      </code>
    </pre>
  );
}
