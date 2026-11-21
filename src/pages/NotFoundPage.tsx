import { Link } from 'react-router-dom';
import { ThemeToggle } from '@/components/ui/theme-toggle';

export function NotFoundPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-20 text-center">
      <div className="mb-6 flex justify-end"><ThemeToggle /></div>
      <Link to="/" aria-label="SERVE HUB home" className="mx-auto mb-8 inline-flex rounded-md bg-white p-2">
        <img src="/serve-hub-logo.png" alt="SERVE HUB" width="1665" height="410" className="h-auto w-44" />
      </Link>
      <h1 className="text-3xl font-bold text-primary">Page not found</h1>
      <Link className="mt-6 inline-block text-primary underline" to="/">Return home</Link>
    </main>
  );
}
