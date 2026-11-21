import { ArrowRight, Building2, Search, ShieldCheck, Users } from 'lucide-react';
import { ThemeToggle } from '@/components/ui/theme-toggle';

export function HomePage() {
  const portalUrl = import.meta.env.VITE_PORTAL_URL?.replace(/\/+$/, '') || 'http://localhost:5174';
  return (
    <div className="min-h-screen overflow-x-hidden bg-background text-foreground">
      <header className="sticky top-0 z-30 border-b border-border bg-card/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 py-5 sm:px-6">
          <a className="inline-flex rounded-md bg-white p-2" href="/" aria-label="SERVE HUB home">
            <img src="/serve-hub-logo.png" alt="SERVE HUB" width="1665" height="410" className="h-auto w-28 sm:w-44" />
          </a>
          <nav className="flex items-center gap-2 text-sm sm:gap-3" aria-label="Marketing navigation">
            <a className="hidden hover:text-primary sm:inline" href="#how-it-works">How it works</a>
            <ThemeToggle />
            <a className="rounded-md bg-primary px-4 py-2.5 font-semibold text-primary-foreground" href={portalUrl}>Open portal</a>
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-6 py-20">
        <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-secondary">Sri Lanka service marketplace</p>
        <h1 className="max-w-3xl text-4xl font-bold leading-tight text-primary sm:text-5xl">
          Every Service. One Platform.
        </h1>
        <p className="mt-6 max-w-2xl text-lg">
          SERVE HUB connects customers, independent professionals and businesses across Sri Lanka.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a className="inline-flex min-h-11 items-center justify-center rounded-md bg-primary px-5 text-sm font-semibold text-primary-foreground" href={`${portalUrl}/search`}>Find a provider</a>
          <a className="inline-flex min-h-11 items-center justify-center rounded-md border border-primary px-5 text-sm font-semibold text-primary" href={portalUrl}>Open service portal</a>
        </div>

        <section id="how-it-works" className="mt-20 grid gap-4 md:grid-cols-3">
          <article className="rounded-xl border border-border bg-card p-6">
            <Search className="h-6 w-6 text-secondary" aria-hidden="true" />
            <h2 className="mt-4 text-xl font-semibold text-primary">Discover services</h2>
            <p className="mt-2 text-sm text-foreground-secondary">Search by service, category and location in the service portal.</p>
          </article>
          <article className="rounded-xl border border-border bg-card p-6">
            <Users className="h-6 w-6 text-secondary" aria-hidden="true" />
            <h2 className="mt-4 text-xl font-semibold text-primary">Compare providers</h2>
            <p className="mt-2 text-sm text-foreground-secondary">Evaluate provider profiles, services and available public information.</p>
          </article>
          <article className="rounded-xl border border-border bg-card p-6">
            <ShieldCheck className="h-6 w-6 text-secondary" aria-hidden="true" />
            <h2 className="mt-4 text-xl font-semibold text-primary">Built for trust</h2>
            <p className="mt-2 text-sm text-foreground-secondary">Provider verification and administration are handled separately through dedicated applications.</p>
          </article>
        </section>

        <section className="mt-16 grid gap-4 rounded-xl bg-primary px-6 py-10 text-primary-foreground sm:grid-cols-2 sm:px-10">
          <div>
            <Building2 className="h-7 w-7 text-primary-foreground" aria-hidden="true" />
            <h2 className="mt-4 text-2xl font-bold">For service providers</h2>
            <p className="mt-2 max-w-md text-sm text-primary-foreground/80">Manage profiles, services, coverage and provider workflows in the portal.</p>
          </div>
          <a className="inline-flex min-h-12 items-center justify-center justify-self-start rounded-md bg-white px-5 text-sm font-semibold text-[#142d4e] sm:self-end sm:justify-self-end" href={`${portalUrl}/register-provider`}>
            Provider portal <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
          </a>
        </section>
      </main>
    </div>
  );
}
