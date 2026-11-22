import { Link } from 'react-router-dom';
import { ThemeToggle } from '@/components/ui/theme-toggle';

export function NotFoundPage() {
  return (
    <>
      <header className="border-b border-border bg-card">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <Link to="/" aria-label="SERVE HUB home" className="inline-flex rounded-md bg-white p-2">
            <img src="/serve-hub-logo.png" alt="SERVE HUB" width="1665" height="410" className="h-auto w-36 sm:w-44" />
          </Link>
          <ThemeToggle />
        </div>
      </header>
      <main className="mx-auto max-w-3xl px-6 py-20 text-center">
        <h1 className="text-3xl font-bold text-primary">Page not found</h1>
        <Link className="mt-6 inline-block text-primary underline" to="/">Return home</Link>
      </main>
    </>
  );
}
