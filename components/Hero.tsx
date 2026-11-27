import Image from "next/image";
import { profile } from "@/content/portfolio";
import { withBasePath } from "@/lib/site";

export function Hero() {
  return (
    <section id="hero" className="w-full bg-canvas px-8 pb-28 pt-6 md:px-16">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-stretch lg:grid-cols-12 gap-12 lg:min-h-[760px]">
        <div className="flex flex-col justify-between py-4 lg:col-span-7">
          <div>
            <span className="mb-6 block font-mono text-xs uppercase tracking-widest text-muted">
              {profile.heroLabel}
            </span>
            <h1 className="select-none text-[17vw] font-black uppercase leading-[0.8] tracking-monumental text-ink lg:text-[10rem]">
              {profile.heroLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </h1>
          </div>
          <div className="mt-16 max-w-xl lg:mt-20">
            <p className="text-2xl font-medium leading-[1.15] tracking-editorial text-ink md:text-3xl lg:text-[34px]">
              {profile.tagline}
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-6">
              <a
                href="#projetos"
                className="bg-accent px-8 py-4 text-sm font-bold uppercase tracking-wider text-canvas transition-colors hover:bg-accent-hover"
              >
                Ver projetos
              </a>
              <a
                href="#sobre"
                className="py-4 text-sm font-semibold tracking-wide text-ink transition-colors hover:text-muted"
              >
                Conhecer atuação →
              </a>
            </div>
          </div>
        </div>
        <div className="relative h-[620px] w-full overflow-hidden bg-surface lg:col-span-5 lg:h-auto">
          <Image
            src={withBasePath(profile.portrait.src)}
            alt={profile.portrait.alt}
            fill
            priority
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="object-cover object-center"
          />
        </div>
      </div>
    </section>
  );
}
