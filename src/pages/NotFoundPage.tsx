import { Link } from 'react-router-dom';
import { ThemeToggle } from '@/components/ui/theme-toggle';
import { LanguageSwitch } from '@/components/ui/language-switch';
import { useLanguage } from '@/lib/language';

export function NotFoundPage() {
  const { language } = useLanguage();
  return (
    <>
      <header className="border-b border-border bg-card">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <Link to="/" aria-label="SEWA HUB home" className="inline-flex rounded-md bg-white p-2">
            <img src="/sewa-hub-logo.png" alt="SEWA HUB" width="1680" height="436" className="h-auto w-36 sm:w-44" />
          </Link>
          <div className="flex items-center gap-2"><LanguageSwitch /><ThemeToggle /></div>
        </div>
      </header>
      <main className="mx-auto max-w-3xl px-6 py-20 text-center">
        <h1 className="text-3xl font-bold text-primary">{language === 'si' ? 'පිටුව හමු නොවීය' : 'Page not found'}</h1>
        <Link className="mt-6 inline-block text-primary underline" to="/">{language === 'si' ? 'මුල් පිටුවට යන්න' : 'Return home'}</Link>
      </main>
    </>
  );
}
