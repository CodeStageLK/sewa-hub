import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuthStore } from '@/stores/auth-store';

export function ProtectedCustomerRoute() {
  const location = useLocation();
  const { user, isInitialized, isLoading } = useAuthStore();

  if (!isInitialized || isLoading) {
    return <main className="grid min-h-screen place-items-center text-sm text-foreground-secondary">Checking your session…</main>;
  }
  if (!user || !user.customerProfile || !user.roles.includes('CUSTOMER')) {
    const returnTo = `${location.pathname}${location.search}`;
    return <Navigate to="/login" replace state={{ from: returnTo }} />;
  }
  return <Outlet />;
}
