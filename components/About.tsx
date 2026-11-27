import { about } from "@/content/portfolio";

export function About() {
  return (
    <section id="sobre" className="w-full bg-surface px-8 py-32 md:px-16">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-24">
        <div className="flex flex-col justify-between lg:col-span-5">
          <div>
            <h2 className="mb-12 text-5xl font-bold leading-none tracking-monumental text-ink lg:text-6xl">
              {about.title}
            </h2>
            <p className="max-w-md text-lg leading-relaxed text-muted">
              {about.summary}
            </p>
          </div>
          <div className="mt-16 lg:mt-24">
            <span className="mb-6 block font-mono text-xs uppercase tracking-widest text-muted">
              {about.stackLabel}
            </span>
            <ul className="space-y-2 text-2xl font-bold tracking-editorial text-ink lg:text-3xl">
              {about.stack.map((tech) => (
                <li key={tech}>{tech}</li>
              ))}
            </ul>
          </div>
        </div>
        <div className="space-y-8 text-[19px] leading-[1.7] text-ink/90 lg:col-span-7">
          <p className="text-2xl font-medium leading-[1.3] tracking-editorial text-ink lg:text-3xl">
            {about.lead}
          </p>
          {about.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
