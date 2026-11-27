import { existsSync } from "node:fs";
import path from "node:path";
import { contact } from "@/content/portfolio";
import { withBasePath } from "@/lib/site";

// Checked at build time: the download button only renders once the PDF is in /public.
const isResumeAvailable = existsSync(
  path.join(process.cwd(), "public", contact.resume.href),
);

export function Contact() {
  return (
    <section id="contato" className="w-full bg-canvas px-8 pb-24 pt-32 md:px-16">
      <div className="mx-auto max-w-[1440px]">
        <span className="mb-6 block font-mono text-xs uppercase tracking-widest text-muted">
          {contact.label}
        </span>
        <h2 className="mb-12 text-5xl font-black leading-none tracking-monumental text-ink md:text-7xl lg:text-8xl">
          {contact.title}
        </h2>
        <a
          href={`mailto:${contact.email}`}
          className="mb-16 inline-block break-all text-2xl font-bold tracking-editorial text-ink transition-colors hover:text-accent md:text-4xl lg:text-5xl"
        >
          {contact.email}
        </a>
        <div className="flex flex-col items-start gap-10 md:flex-row md:items-center">
          <ul className="flex items-center gap-10 text-base font-semibold uppercase tracking-wider text-muted">
            {contact.links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-ink"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          {isResumeAvailable && (
            <a
              href={withBasePath(contact.resume.href)}
              download={contact.resume.fileName}
              className="bg-accent px-6 py-3 text-sm font-semibold text-canvas transition-colors hover:bg-accent-hover"
            >
              {contact.resume.label}
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
