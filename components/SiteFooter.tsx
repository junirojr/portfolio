import { profile } from "@/content/portfolio";

export function SiteFooter() {
  return (
    <footer className="w-full overflow-hidden bg-canvas px-8 pb-14 pt-16 md:px-16">
      <div className="mx-auto max-w-[1440px]">
        <p
          aria-hidden="true"
          className="block w-full select-none whitespace-nowrap text-[12vw] font-black uppercase leading-[0.7] tracking-monumental text-ink/10"
        >
          {profile.name}
        </p>
        <div className="mt-14 flex flex-col items-start justify-between gap-4 font-mono text-xs text-muted md:flex-row md:items-center">
          <p>
            © {profile.copyrightYear} {profile.name}. Todos os direitos reservados.
          </p>
          <p>
            {profile.location} — {profile.footerRole}
          </p>
        </div>
      </div>
    </footer>
  );
}
