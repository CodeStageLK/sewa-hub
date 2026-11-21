import { Link } from 'react-router-dom';
import { Badge, Card } from '@/components/ui/display';
import { useAuthStore } from '@/stores/auth-store';

export function DashboardPage() {
  const { user } = useAuthStore();

  if (!user) return null;

  const completedFields = [
    Boolean(user.email),
    Boolean(user.customerProfile?.firstName),
    Boolean(user.customerProfile?.lastName),
    user.isEmailVerified,
  ].filter(Boolean).length;
  const profileCompletion = Math.round((completedFields / 4) * 100);

  return (
    <section className="space-y-6">
      <header>
        <p className="text-sm text-foreground-secondary">Customer dashboard</p>
        <h1 className="mt-1 text-3xl font-bold text-primary">
          Welcome, {user.customerProfile?.firstName ?? 'customer'}
        </h1>
      </header>

      <div className="grid gap-4 md:grid-cols-2">
        <Card className="p-5">
          <h2 className="font-semibold text-primary">Account overview</h2>
          <dl className="mt-4 space-y-3 text-sm">
            <div className="flex items-center justify-between gap-4">
              <dt className="text-foreground-secondary">Email</dt>
              <dd className="truncate text-right font-medium">{user.email}</dd>
            </div>
            <div className="flex items-center justify-between gap-4">
              <dt className="text-foreground-secondary">Email verification</dt>
              <dd>
                {user.isEmailVerified
                  ? <Badge className="border-success/30 bg-success/10 text-success">Verified</Badge>
                  : <Badge className="border-warning/30 bg-warning/10 text-warning">Pending</Badge>}
              </dd>
            </div>
          </dl>
        </Card>

        <Card className="p-5">
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-semibold text-primary">Profile completion</h2>
            <span className="text-sm font-bold text-secondary">{profileCompletion}%</span>
          </div>
          <div className="mt-4 h-2 overflow-hidden rounded-full bg-muted" role="progressbar" aria-label="Profile completion" aria-valuemin={0} aria-valuemax={100} aria-valuenow={profileCompletion}>
            <div className="h-full rounded-full bg-secondary transition-[width]" style={{ width: `${profileCompletion}%` }} />
          </div>
          <p className="mt-3 text-xs text-foreground-secondary">
            Based only on name, email, and email verification fields currently returned by the account API.
          </p>
        </Card>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Card className="p-5">
          <h2 className="font-semibold text-primary">My Profile</h2>
          <p className="mt-2 text-sm text-foreground-secondary">View your customer account details.</p>
          <Link to="/dashboard/profile" className="mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-primary underline">View profile</Link>
        </Card>
        <Card className="p-5">
          <h2 className="font-semibold text-primary">Account Settings</h2>
          <p className="mt-2 text-sm text-foreground-secondary">Manage password and active sessions.</p>
          <Link to="/dashboard/settings" className="mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-primary underline">Open settings</Link>
        </Card>
      </div>

      <Card className="border-dashed p-5">
        <h2 className="font-semibold text-primary">More account activity</h2>
        <p className="mt-2 text-sm text-foreground-secondary">
          Service requests, bookings, quotations, and reviews will appear here in later phases.
          No sample or fabricated activity is displayed.
        </p>
      </Card>
    </section>
  );
}
