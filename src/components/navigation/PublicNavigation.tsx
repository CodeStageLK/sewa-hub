import { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useThemeStore } from '@/stores/theme-store';
import { Tooltip } from '@/components/ui/navigation';

export function PublicHeader() {
  const [open, setOpen] = useState(false);
  const { theme, toggleTheme } = useThemeStore();

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const links = (
    <>
      <Link className="rounded-md px-3 py-2 hover:bg-muted" to="/services" onClick={() => setOpen(false)}>Find services</Link>
      <Link className="rounded-md px-3 py-2 hover:bg-muted" to="/categories" onClick={() => setOpen(false)}>Categories</Link>
      <a className="rounded-md px-3 py-2 font-semibold text-secondary" href="/provider" onClick={() => setOpen(false)}>Become a provider</a>
    </>
  );

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-card/95 backdrop-blur">
      <div className="mx-auto flex min-h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link className="text-lg font-bold tracking-tight text-primary" to="/" aria-label="SERVE HUB home">SERVE HUB</Link>
        <nav className="hidden items-center gap-1 text-sm lg:flex" aria-label="Public navigation">
          {links}
          <Tooltip label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}>
            <button type="button" className="grid h-11 w-11 place-items-center rounded-md hover:bg-muted" onClick={toggleTheme} aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}>
              {theme === 'light' ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
            </button>
          </Tooltip>
          <Link className="ml-2 rounded-md px-3 py-2 hover:bg-muted" to="/auth/login">Log in</Link>
          <Link className="ml-1 rounded-md bg-secondary px-4 py-2.5 font-semibold text-secondary-foreground" to="/auth/register">Register</Link>
        </nav>
        <div className="flex items-center gap-1 lg:hidden">
          <Tooltip label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}>
            <button type="button" className="grid h-11 w-11 place-items-center rounded-md hover:bg-muted" onClick={toggleTheme} aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}>
              {theme === 'light' ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
            </button>
          </Tooltip>
          <button type="button" className="grid h-11 w-11 place-items-center rounded-md hover:bg-muted" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen((value) => !value)}>
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
      {open ? (
        <div id="mobile-navigation" className="border-t border-border bg-card px-4 py-4 lg:hidden">
          <nav className="mx-auto flex max-w-6xl flex-col gap-1 text-sm" aria-label="Mobile navigation">{links}<Link className="rounded-md px-3 py-3 hover:bg-muted" to="/auth/login" onClick={() => setOpen(false)}>Log in</Link><Link className="mt-2 rounded-md bg-secondary px-4 py-3 text-center font-semibold text-secondary-foreground" to="/auth/register" onClick={() => setOpen(false)}>Register</Link></nav>
        </div>
      ) : null}
    </header>
  );
}

export function PublicFooter() {
  return (
    <footer className="mt-auto border-t border-border bg-card">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-8 text-sm text-foreground-secondary sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <span>© {new Date().getFullYear()} SERVE HUB</span>
        <nav className="flex gap-5" aria-label="Footer navigation"><Link to="/about">About</Link><Link to="/help">Help</Link><Link to="/privacy">Privacy</Link></nav>
      </div>
    </footer>
  );
}
