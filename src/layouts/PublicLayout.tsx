import { Outlet } from 'react-router-dom';
import { PublicFooter, PublicHeader } from '@/components/navigation/PublicNavigation';
import { ToastViewport } from '@/components/feedback/toast-viewport';

export function PublicLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <PublicHeader />
      <Outlet />
      <PublicFooter />
      <ToastViewport />
    </div>
  );
}
