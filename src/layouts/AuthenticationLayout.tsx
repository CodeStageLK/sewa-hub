import { Link, Outlet } from 'react-router-dom';
import { ToastViewport } from '@/components/feedback/toast-viewport';

export function AuthenticationLayout() {
  return (
    <main className="grid min-h-screen place-items-center bg-background px-6 py-12">
      <div className="w-full max-w-md">
        <Link className="mb-8 block text-center text-xl font-bold text-primary" to="/">SEWA HUB</Link>
        <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
          <Outlet />
        </div>
        <ToastViewport />
      </div>
    </main>
  );
}
