import { Badge, Card } from '@/components/ui/display';
import { Alert } from '@/components/ui/feedback';
import { useAuthStore } from '@/stores/auth-store';

export function CustomerProfilePage() {
  const { user } = useAuthStore();

  if (!user) return null;

  return (
    <section className="space-y-6">
      <header>
        <p className="text-sm text-foreground-secondary">Customer account</p>
        <h1 className="mt-1 text-3xl font-bold text-primary">My Profile</h1>
      </header>

      <Card className="p-5 sm:p-6">
        <dl className="grid gap-5 sm:grid-cols-2">
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wide text-foreground-secondary">First name</dt>
            <dd className="mt-2 font-medium">{user.customerProfile?.firstName ?? 'Not available'}</dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wide text-foreground-secondary">Last name</dt>
            <dd className="mt-2 font-medium">{user.customerProfile?.lastName ?? 'Not available'}</dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wide text-foreground-secondary">Email address</dt>
            <dd className="mt-2 break-all font-medium">{user.email}</dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wide text-foreground-secondary">Email verification</dt>
            <dd className="mt-2">
              {user.isEmailVerified
                ? <Badge className="border-success/30 bg-success/10 text-success">Verified</Badge>
                : <Badge className="border-warning/30 bg-warning/10 text-warning">Pending verification</Badge>}
            </dd>
          </div>
        </dl>
      </Card>

      <Alert tone="info" title="Profile updates unavailable">
        The current backend authentication API does not provide a customer profile update endpoint.
        Protected fields and profile data cannot be edited until that capability is added.
      </Alert>
    </section>
  );
}
