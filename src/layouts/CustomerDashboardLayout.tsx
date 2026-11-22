import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Navigate, NavLink, Outlet, useLocation } from 'react-router-dom';
import { useAuthStore } from '@/stores/auth-store';
import { ToastViewport } from '@/components/feedback/toast-viewport';

export function CustomerDashboardLayout() {
  const location = useLocation();
  const { user, isInitialized, isLoading, logout } = useAuthStore();
  const [mobileOpen, setMobileOpen] = useState(false);

  if (!isInitialized || isLoading) {
    return <main className="grid min-h-screen place-items-center">Loading…</main>;
  }
  if (!user || !user.customerProfile || !user.roles.includes('CUSTOMER')) {
    return <Navigate to="/login" replace state={{ from: `${location.pathname}${location.search}` }} />;
  }

  const navItems = [
    { to: '/dashboard', label: 'Overview', end: true },
    { to: '/dashboard/profile', label: 'My Profile', end: false },
    { to: '/dashboard/settings', label: 'Account Settings', end: false },
  ];

  const navigation = (
    <nav className="space-y-1" aria-label="Customer account navigation">
      {navItems.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          end={item.end}
          onClick={() => setMobileOpen(false)}
          className={({ isActive }) =>
            `block min-h-11 rounded-md px-3 py-2.5 text-sm font-medium ${
              isActive ? 'bg-secondary text-secondary-foreground' : 'text-foreground hover:bg-muted'
            }`
          }
        >
          {item.label}
        </NavLink>
      ))}
    </nav>
  );

  const currentLabel =
    location.pathname === '/dashboard/profile'
      ? 'My Profile'
      : location.pathname === '/dashboard/settings'
        ? 'Account Settings'
        : 'Overview';

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-30 border-b border-border bg-card">
        <div className="mx-auto flex min-h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              className="grid h-11 w-11 place-items-center rounded-md hover:bg-muted lg:hidden"
              aria-label={mobileOpen ? 'Close account navigation' : 'Open account navigation'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((open) => !open)}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
            <NavLink to="/" className="font-bold text-primary">SERVE HUB</NavLink>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden text-sm text-foreground-secondary sm:inline">
              {user.customerProfile.firstName}
            </span>
            <button type="button" className="min-h-11 rounded-md px-3 text-sm font-semibold text-primary hover:bg-muted" onClick={() => void logout()}>
              Log out
            </button>
          </div>
        </div>
      </header>

      {mobileOpen ? (
        <div className="fixed inset-0 z-40 lg:hidden" role="dialog" aria-modal="true" aria-label="Account navigation">
          <button type="button" className="absolute inset-0 bg-card-featured-bg/70" aria-label="Close account navigation" onClick={() => setMobileOpen(false)} />
          <aside className="absolute bottom-0 left-0 top-0 w-[min(88vw,300px)] bg-card p-5 shadow-lg">
            <p className="mb-5 font-bold text-primary">SERVE HUB Account</p>
            {navigation}
          </aside>
        </div>
      ) : null}

      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-8 sm:px-6 lg:grid-cols-[220px_minmax(0,1fr)]">
        <aside className="hidden rounded-lg border border-border bg-card p-4 lg:block" aria-label="Account navigation">
          {navigation}
        </aside>
        <main>
          <nav aria-label="Breadcrumb" className="mb-5 text-sm text-foreground-secondary">
            <ol className="flex items-center gap-2">
              <li><NavLink to="/dashboard" className="hover:text-primary">Dashboard</NavLink></li>
              {location.pathname !== '/dashboard' ? <><li aria-hidden="true">/</li><li aria-current="page">{currentLabel}</li></> : null}
            </ol>
          </nav>
          <Outlet />
        </main>
      </div>
      <ToastViewport />
    </div>
  );
}
