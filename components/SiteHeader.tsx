import { navigation, profile } from "@/content/portfolio";

export function SiteHeader() {
  return (
    <header className="w-full bg-canvas px-8 py-8 md:px-16">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between">
        <a
          href="#hero"
          className="text-xl font-bold tracking-tight text-ink transition-opacity hover:opacity-80"
        >
          {profile.name}
        </a>
        <nav aria-label="Principal" className="flex items-center gap-12">
          <ul className="hidden items-center gap-8 text-[15px] font-medium text-muted md:flex">
            {navigation.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="transition-colors hover:text-ink">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#contato"
            className="bg-accent px-6 py-3 text-sm font-semibold text-canvas transition-colors hover:bg-accent-hover"
          >
            Fale comigo
          </a>
        </nav>
      </div>
    </header>
  );
}
