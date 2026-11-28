import { COMPANY } from '@/lib/company';

export interface TocItem {
  id: string;
  label: string;
}

interface LegalLayoutProps {
  title: string;
  lastUpdated?: string;
  toc: TocItem[];
  children: React.ReactNode;
}

export function LegalLayout({
  title,
  lastUpdated = COMPANY.lastUpdated,
  toc,
  children,
}: LegalLayoutProps) {
  return (
    <div className="bg-background py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-12 lg:gap-12">
          {/* Sticky Table of Contents on Desktop */}
          <aside className="hidden lg:col-span-4 lg:block">
            <div className="sticky top-24 rounded-3xl border border-primarySoft bg-white p-6 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                On this page
              </p>
              <nav aria-label="Table of contents" className="mt-4">
                <ul className="space-y-2.5 text-sm">
                  {toc.map((item) => (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        className="block rounded-lg py-0.5 text-muted transition-colors hover:text-primary"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </aside>

          {/* Main Legal Content */}
          <article className="lg:col-span-8">
            <div className="mx-auto max-w-3xl rounded-3xl border border-primarySoft bg-white p-6 shadow-sm sm:p-10">
              <header className="border-b border-primarySoft pb-6">
                <p className="text-sm font-medium text-primary">
                  {COMPANY.brand} &middot; {COMPANY.legalName}
                </p>
                <h1 className="mt-2 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                  {title}
                </h1>
                <p className="mt-3 text-sm text-muted">
                  Last updated: {lastUpdated}
                </p>
              </header>

              {/* Mobile TOC */}
              <nav
                aria-label="Table of contents"
                className="mt-6 rounded-2xl bg-primarySoft/50 p-4 lg:hidden"
              >
                <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                  Contents
                </p>
                <ul className="mt-2 space-y-1.5 text-sm">
                  {toc.map((item) => (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        className="text-ink underline-offset-2 hover:text-primary hover:underline"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>

              <div className="mt-8 space-y-8 text-[15px] leading-relaxed text-ink/90">
                {children}
              </div>
            </div>
          </article>
        </div>
      </div>
    </div>
  );
}
