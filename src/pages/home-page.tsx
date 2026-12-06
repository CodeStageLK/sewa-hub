import { useState, type FormEvent } from 'react';
import {
  ArrowRight,
  BadgeCheck,
  BriefcaseBusiness,
  Building2,
  CarFront,
  GraduationCap,
  Heart,
  MapPin,
  Megaphone,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
  Wrench,
} from 'lucide-react';
import { ThemeToggle } from '@/components/ui/theme-toggle';
import { LanguageSwitch } from '@/components/ui/language-switch';
import { portalLink, useLanguage } from '@/lib/language';
import { translations } from '@/lib/home-translations';

const categories = [
  { title: 'Home & Property', examples: 'Plumbing, electrical work, repairs, cleaning and painting', icon: Wrench },
  { title: 'Vehicle Services', examples: 'Mechanics, vehicle care, towing and auto services', icon: CarFront },
  { title: 'Beauty & Personal Care', examples: 'Hair, makeup, grooming and wellness services', icon: Heart },
  { title: 'Education & Training', examples: 'Tutoring, language lessons, music and skills training', icon: GraduationCap },
  { title: 'Events & Entertainment', examples: 'Photography, catering, music, décor and event support', icon: Sparkles },
  { title: 'IT & Professional', examples: 'Web and IT support, design, accounting and consulting', icon: BriefcaseBusiness },
  { title: 'Business & Office', examples: 'Office maintenance, staffing, printing and business services', icon: Building2 },
] satisfies Array<{ title: keyof typeof translations; examples: keyof typeof translations; icon: typeof Wrench }>;

const customerSteps = [
  { title: 'Search or post a request', description: 'Tell us what you need and where. Search providers by service and area, or share your job so interested providers can respond.' },
  { title: 'Compare quotes and profiles', description: 'Review prices, experience, service areas and provider trust signals. Choose the person or business that fits.' },
  { title: 'Book, then leave a review', description: 'Agree the details directly, complete the job and share a verified review to help the next customer.' },
] satisfies Array<{ title: keyof typeof translations; description: keyof typeof translations }>;

const providerSteps = [
  { title: 'Create your profile', description: 'Add your service categories, coverage areas, pricing, portfolio and the details customers need to choose you.' },
  { title: 'Receive enquiries and send quotes', description: 'Connect with nearby customers, understand the work and respond with a clear quote.' },
  { title: 'Manage bookings and grow', description: 'Keep bookings organised, build a strong track record and grow your reach over time.' },
] satisfies Array<{ title: keyof typeof translations; description: keyof typeof translations }>;

const plans = [
  { name: 'Basic', price: 'Rs. 0', description: 'Start with a free basic listing.' },
  { name: 'Standard', price: 'Rs. 1,500/mo', description: 'An optional step up for an active provider.' },
  { name: 'Professional', price: 'Rs. 3,000/mo', description: 'For providers ready to build more visibility.' },
  { name: 'Premium', price: 'Rs. 5,000/mo', description: 'For established providers looking to expand.' },
  { name: 'Business', price: 'Rs. 10,000/mo', description: 'For businesses managing a broader presence.' },
] satisfies Array<{ name: keyof typeof translations; price: string; description: keyof typeof translations }>;

export function HomePage() {
  const portalUrl = import.meta.env.VITE_PORTAL_URL?.replace(/\/+$/, '') || 'http://localhost:5174';
  const { language } = useLanguage();
  const t = (text: keyof typeof translations) => language === 'si' ? translations[text] : text;
  const link = (path: string, query?: string) => portalLink(portalUrl, path, language, query);
  const [service, setService] = useState('');
  const [area, setArea] = useState('');

  function searchProviders(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const query = [service.trim(), area.trim()].filter(Boolean).join(' ');
    window.location.assign(link('/search', query));
  }

  return (
    <div className="min-h-screen overflow-x-hidden bg-background text-foreground">
      <header className="sticky top-0 z-30 border-b border-border bg-card/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-6">
          <a className="inline-flex shrink-0 rounded-md bg-white p-2" href="/" aria-label="SEWA HUB home">
            <img src="/sewa-hub-logo.png" alt="SEWA HUB" width="1680" height="436" className="h-auto w-28 sm:w-40" />
          </a>
          <nav className="flex flex-wrap items-center gap-2 text-sm sm:gap-5" aria-label={language === 'si' ? 'ප්‍රධාන සංචාලනය' : 'Main navigation'}>
            <a className="hidden hover:text-secondary md:inline" href="#how-it-works">{t('How it works')}</a>
            <a className="hidden hover:text-secondary md:inline" href="#categories">{t('Services')}</a>
            <a className="hidden hover:text-secondary md:inline" href="#providers">{t('For providers')}</a>
            <a className="rounded-md bg-secondary px-3 py-2.5 text-center font-semibold text-secondary-foreground sm:px-4" href={link('/search')}>{t('Browse providers')}</a>
            <LanguageSwitch />
            <ThemeToggle />
          </nav>
        </div>
      </header>

      <main>
        <section className="bg-card-featured-bg text-card-featured-text">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-[1.05fr_0.95fr]">
            <div>
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-secondary">{t("Sri Lanka's service marketplace")}</p>
              <h1 className="max-w-2xl text-4xl font-bold leading-tight sm:text-6xl">{t('Every Service.')}<br />{t('One Platform.')}</h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-card-featured-text/80">
                {t('Find trusted help close to home—or get your services in front of more customers. Sewa Hub brings Sri Lankan customers and service providers together.')}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a className="inline-flex min-h-12 items-center justify-center rounded-md bg-accent px-5 font-semibold text-accent-foreground" href={link('/register')}>
                  {t('Post a request')} <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                </a>
                <a className="inline-flex min-h-12 items-center justify-center rounded-md border border-card-featured-text/40 px-5 font-semibold hover:bg-card-featured-text/10" href={link('/search')}>
                  {t('Browse providers')}
                </a>
              </div>
            </div>

            <div className="rounded-2xl bg-card p-5 text-foreground shadow-lg sm:p-7">
              <div className="mb-5">
                <p className="text-sm font-semibold text-secondary">{t('Find the right service')}</p>
                <h2 className="mt-1 text-2xl font-bold text-primary">{t('What do you need done?')}</h2>
                <p className="mt-2 text-sm text-foreground-secondary">{t('Search by service and Sri Lankan town or area.')}</p>
              </div>
              <form className="space-y-4" role="search" onSubmit={searchProviders}>
                <label className="block">
                  <span className="mb-1.5 block text-sm font-medium">{t('Service')}</span>
                  <span className="flex items-center rounded-md border border-input-border bg-input-bg px-3 focus-within:ring-2 focus-within:ring-secondary">
                    <Search className="mr-2 h-4 w-4 shrink-0 text-foreground-secondary" aria-hidden="true" />
                    <input className="min-h-12 w-full bg-transparent text-sm outline-none" value={service} onChange={(event) => setService(event.target.value)} placeholder={t('e.g. plumber, tutor, photographer')} />
                  </span>
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-sm font-medium">{t('Town or area')}</span>
                  <span className="flex items-center rounded-md border border-input-border bg-input-bg px-3 focus-within:ring-2 focus-within:ring-secondary">
                    <MapPin className="mr-2 h-4 w-4 shrink-0 text-foreground-secondary" aria-hidden="true" />
                    <input className="min-h-12 w-full bg-transparent text-sm outline-none" value={area} onChange={(event) => setArea(event.target.value)} placeholder={t('e.g. Nugegoda, Negombo, Colombo 05')} />
                  </span>
                </label>
                <button className="inline-flex min-h-12 w-full items-center justify-center rounded-md bg-secondary px-5 font-semibold text-secondary-foreground hover:bg-secondary-hover" type="submit">
                  {t('Search services')} <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                </button>
              </form>
              <a className="mt-4 flex min-h-11 items-center justify-center rounded-md border border-status-urgent-text/30 bg-status-urgent-bg px-4 text-center text-sm font-semibold text-status-urgent-text hover:opacity-90" href={link('/register')}>
                {t('Need help urgently? Start an urgent request')}
              </a>
              <p className="mt-2 text-center text-xs text-foreground-secondary">{t('For urgent situations that require emergency services, contact the relevant authorities.')}</p>
            </div>
          </div>
        </section>

        <section id="how-it-works" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-secondary">{t('Straightforward from start to finish')}</p>
            <h2 className="mt-2 text-3xl font-bold text-primary sm:text-4xl">{t('A better way to get work done')}</h2>
            <p className="mt-3 text-foreground-secondary">{t('One place to find a service, understand your options and connect with the right people.')}</p>
          </div>
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <article className="rounded-2xl border border-border bg-card p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-secondary/10 text-secondary"><Search className="h-5 w-5" aria-hidden="true" /></span>
                <div><p className="text-xs font-semibold uppercase tracking-wider text-secondary">{t('For customers')}</p><h3 className="text-xl font-bold text-primary">{t('Find help with confidence')}</h3></div>
              </div>
              <ol className="mt-6 space-y-5">
                {customerSteps.map((step, index) => <li key={step.title} className="flex gap-4"><span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-muted text-sm font-bold text-primary">{index + 1}</span><div><h4 className="font-semibold">{t(step.title)}</h4><p className="mt-1 text-sm leading-6 text-foreground-secondary">{t(step.description)}</p></div></li>)}
              </ol>
              <a className="mt-7 inline-flex min-h-11 items-center font-semibold text-secondary hover:underline" href={link('/search')}>{t('Start browsing')} <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" /></a>
            </article>
            <article id="providers" className="rounded-2xl bg-card-featured-bg p-6 text-card-featured-text sm:p-8">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-card-featured-text/10 text-accent"><BriefcaseBusiness className="h-5 w-5" aria-hidden="true" /></span>
                <div><p className="text-xs font-semibold uppercase tracking-wider text-accent">{t('For service providers')}</p><h3 className="text-xl font-bold">{t('Build your business on Sewa Hub')}</h3></div>
              </div>
              <ol className="mt-6 space-y-5">
                {providerSteps.map((step, index) => <li key={step.title} className="flex gap-4"><span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-card-featured-text/10 text-sm font-bold">{index + 1}</span><div><h4 className="font-semibold">{t(step.title)}</h4><p className="mt-1 text-sm leading-6 text-card-featured-text/75">{t(step.description)}</p></div></li>)}
              </ol>
              <a className="mt-7 inline-flex min-h-11 items-center font-semibold text-accent hover:underline" href={link('/register-provider')}>{t('Create your provider profile')} <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" /></a>
            </article>
          </div>
        </section>

        <section id="categories" className="bg-muted/70">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-widest text-secondary">{t('Services for everyday needs')}</p>
                <h2 className="mt-2 text-3xl font-bold text-primary sm:text-4xl">{t('One marketplace, many skills')}</h2>
              </div>
              <p className="max-w-md text-sm leading-6 text-foreground-secondary">{t('Categories are planned for a phased launch, starting in selected Western Province locations. Availability will grow as Sewa Hub expands.')}</p>
            </div>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {categories.map(({ title, examples, icon: Icon }) => (
                <article key={title} className="rounded-xl border border-border bg-card p-5">
                  <div className="flex items-start justify-between gap-3">
                    <span className="grid h-11 w-11 place-items-center rounded-lg bg-secondary/10 text-secondary"><Icon className="h-5 w-5" aria-hidden="true" /></span>
                    <span className="rounded-full bg-accent/20 px-2.5 py-1 text-xs font-semibold text-primary">{t('Phased launch')}</span>
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-primary">{t(title)}</h3>
                  <p className="mt-2 text-sm leading-6 text-foreground-secondary">{t(examples)}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="trust" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-secondary">{t('Trust, made visible')}</p>
              <h2 className="mt-2 text-3xl font-bold text-primary sm:text-4xl">{t('Choose with more clarity')}</h2>
              <p className="mt-4 leading-7 text-foreground-secondary">{t('Good service starts with useful information. Sewa Hub is designed to help customers compare options and help reliable providers earn trust over time.')}</p>
              <a className="mt-6 inline-flex min-h-11 items-center font-semibold text-secondary hover:underline" href={link('/search')}>{t('Explore provider profiles')} <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" /></a>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <article className="rounded-xl border border-border bg-card p-5"><MapPin className="h-5 w-5 text-secondary" aria-hidden="true" /><h3 className="mt-3 font-semibold text-primary">{t('Local area matching')}</h3><p className="mt-2 text-sm leading-6 text-foreground-secondary">{t('Search for services around your town or area, not just anywhere on the island.')}</p></article>
              <article className="rounded-xl border border-border bg-card p-5"><Search className="h-5 w-5 text-secondary" aria-hidden="true" /><h3 className="mt-3 font-semibold text-primary">{t('Compare multiple quotes')}</h3><p className="mt-2 text-sm leading-6 text-foreground-secondary">{t('Share what you need and compare responses, profiles and pricing before you decide.')}</p></article>
              <article className="rounded-xl border border-border bg-card p-5"><ShieldCheck className="h-5 w-5 text-secondary" aria-hidden="true" /><h3 className="mt-3 font-semibold text-primary">{t('Clear verification levels')}</h3><p className="mt-2 text-sm leading-6 text-foreground-secondary">{t('Provider checks can include phone, identity, business registration and relevant qualifications—with each level shown distinctly.')}</p></article>
              <article className="rounded-xl border border-border bg-card p-5"><BadgeCheck className="h-5 w-5 text-secondary" aria-hidden="true" /><h3 className="mt-3 font-semibold text-primary">{t('Performance you can assess')}</h3><p className="mt-2 text-sm leading-6 text-foreground-secondary">{t('Use reviews, completed work and reliability signals as part of your decision, alongside your own conversation with a provider.')}</p></article>
              <article className="rounded-xl border border-border bg-card p-5 sm:col-span-2"><Star className="h-5 w-5 text-secondary" aria-hidden="true" /><h3 className="mt-3 font-semibold text-primary">{t('Reviews after completed work')}</h3><p className="mt-2 text-sm leading-6 text-foreground-secondary">{t('Customer feedback is tied to completed bookings so reviews can give the community useful context.')}</p></article>
            </div>
          </div>
        </section>

        <section id="plans" className="bg-card-featured-bg text-card-featured-text">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-sm font-semibold uppercase tracking-widest text-accent">{t('Provider growth')}</p>
              <h2 className="mt-2 text-3xl font-bold sm:text-4xl">{t('Start free. Grow when you’re ready.')}</h2>
              <p className="mt-3 leading-7 text-card-featured-text/75">{t('Create a basic listing at no cost. Optional plans and promotional opportunities are intended to give providers more ways to build visibility.')}</p>
            </div>
            <p className="mt-8 text-center text-sm font-semibold text-accent">{t('Illustrative launch pricing — proposed monthly rates, subject to confirmation before launch.')}</p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {plans.map((plan, index) => (
                <article key={plan.name} className={`rounded-xl border border-card-border p-5 ${index === 0 ? 'bg-card-featured-bg text-card-featured-text' : 'bg-card-bg text-foreground'}`}>
                  <h3 className="font-semibold text-price-label">{t(plan.name)}</h3>
                  <p className={`mt-3 text-2xl font-bold ${index === 0 ? 'text-card-featured-text' : 'text-price-value'}`}>{language === 'si' ? plan.price.replace('/mo', '/මාසය') : plan.price}</p>
                  <p className={`mt-3 text-sm leading-6 ${index === 0 ? 'text-card-featured-text/80' : 'text-foreground-secondary'}`}>{t(plan.description)}</p>
                </article>
              ))}
            </div>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              <article className="rounded-xl border border-card-featured-text/20 p-5"><BadgeCheck className="h-5 w-5 text-accent" aria-hidden="true" /><h3 className="mt-3 font-semibold">{t('Quality-checked leads')}</h3><p className="mt-2 text-sm leading-6 text-card-featured-text/75">{t('Lead checks and access options are planned to help providers focus on relevant enquiries.')}</p></article>
              <article className="rounded-xl border border-card-featured-text/20 p-5"><BriefcaseBusiness className="h-5 w-5 text-accent" aria-hidden="true" /><h3 className="mt-3 font-semibold">{t('Booking commissions')}</h3><p className="mt-2 text-sm leading-6 text-card-featured-text/75">{t('Any applicable booking commission will be explained clearly before a provider opts in.')}</p></article>
              <article className="rounded-xl border border-card-featured-text/20 p-5"><Megaphone className="h-5 w-5 text-accent" aria-hidden="true" /><h3 className="mt-3 font-semibold">{t('Featured and business ads')}</h3><p className="mt-2 text-sm leading-6 text-card-featured-text/75">{t('Planned promotion opportunities may include hardware, auto parts, cleaning supplies and rentals.')}</p></article>
            </div>
            <div className="mt-8 text-center">
              <a className="inline-flex min-h-12 items-center justify-center rounded-md bg-accent px-5 font-semibold text-accent-foreground" href={link('/register-provider')}>{t('Join as a service provider')} <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" /></a>
            </div>
          </div>
        </section>

        <section id="rollout" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <div className="rounded-2xl border border-border bg-card p-7 sm:p-10">
            <p className="text-sm font-semibold uppercase tracking-widest text-secondary">{t('Growing across Sri Lanka')}</p>
            <h2 className="mt-2 max-w-3xl text-3xl font-bold text-primary sm:text-4xl">{t('Starting close to home, expanding step by step.')}</h2>
            <p className="mt-4 max-w-3xl leading-7 text-foreground-secondary">{t('Sewa Hub is planned to start in selected Western Province locations. As the marketplace grows, we aim to reach more communities, including Kandy, Galle, Kurunegala, Matara and Anuradhapura. Check current availability in your area.')}</p>
            <a className="mt-6 inline-flex min-h-12 items-center justify-center rounded-md bg-secondary px-5 font-semibold text-secondary-foreground" href={link('/search')}>{t('Check the marketplace')} <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" /></a>
          </div>
        </section>
      </main>

      <footer className="border-t border-border bg-card">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <a className="inline-flex rounded-md bg-white p-2" href="/" aria-label="SEWA HUB home">
              <img src="/sewa-hub-logo.png" alt="SEWA HUB" width="1680" height="436" className="h-auto w-32" />
            </a>
            <p className="mt-3 max-w-md text-sm leading-6 text-foreground-secondary">{t('Every Service. One Platform. Connecting Sri Lankan customers with individuals, skilled workers and businesses.')}</p>
          </div>
          <nav className="flex flex-wrap gap-x-6 gap-y-3 text-sm" aria-label={language === 'si' ? 'පාදක සංචාලනය' : 'Footer navigation'}>
            <a className="hover:text-secondary" href={link('/search')}>{t('Browse services')}</a>
            <a className="hover:text-secondary" href={link('/register-provider')}>{t('Join as a provider')}</a>
            <a className="hover:text-secondary" href="#how-it-works">{t('How it works')}</a>
            <a className="hover:text-secondary" href="#trust">{t('Trust & safety')}</a>
            <a className="hover:text-secondary" href={link('/privacy')}>{t('Privacy')}</a>
            <a className="hover:text-secondary" href={link('/terms')}>{t('Terms')}</a>
          </nav>
          <p className="text-xs text-foreground-secondary md:col-span-2">© {new Date().getFullYear()} Sewa Hub. {t('Service availability varies by location and launch phase.')}</p>
        </div>
      </footer>
    </div>
  );
}
