import { useEffect, useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { Alert } from '@/components/ui/feedback';
import { Badge, Card } from '@/components/ui/display';
import { Button } from '@/components/ui/button';
import { FormField, Input } from '@/components/ui/form-controls';
import {
  changePassword,
  getSessions,
  logoutAll,
  revokeSession,
} from '@/services/auth-api';
import { useAuthStore } from '@/stores/auth-store';
import type { SafeSession } from '@/types/auth';

export function AccountSettingsPage() {
  const navigate = useNavigate();
  const { accessToken, user } = useAuthStore();
  const [sessions, setSessions] = useState<SafeSession[]>([]);
  const [sessionsLoading, setSessionsLoading] = useState(true);
  const [sessionsError, setSessionsError] = useState<string | null>(null);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmation, setConfirmation] = useState('');
  const [passwordLoading, setPasswordLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!accessToken) return;
    setSessionsLoading(true);
    setSessionsError(null);
    getSessions(accessToken)
      .then(setSessions)
      .catch((err: unknown) => setSessionsError(err instanceof Error ? err.message : 'Unable to load sessions.'))
      .finally(() => setSessionsLoading(false));
  }, [accessToken]);

  async function submitPassword(event: FormEvent) {
    event.preventDefault();
    setMessage(null);
    setError(null);
    if (!accessToken) return;
    if (newPassword.length < 12) {
      setError('New password must be at least 12 characters.');
      return;
    }
    if (newPassword !== confirmation) {
      setError('Passwords do not match.');
      return;
    }
    setPasswordLoading(true);
    try {
      await changePassword(currentPassword, newPassword, accessToken);
      setMessage('Password changed successfully. All sessions were revoked.');
      setCurrentPassword('');
      setNewPassword('');
      setConfirmation('');
      useAuthStore.setState({ accessToken: null, csrfToken: null, user: null, expiresAt: null, isInitialized: true });
      navigate('/login', { replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to change password.');
    } finally {
      setPasswordLoading(false);
    }
  }

  async function revoke(id: string) {
    if (!accessToken) return;
    try {
      await revokeSession(accessToken, id);
      setSessions((items) => items.filter((item) => item.id !== id));
    } catch (err) {
      setSessionsError(err instanceof Error ? err.message : 'Unable to revoke session.');
    }
  }

  async function revokeAll() {
    if (!accessToken) return;
    try {
      await logoutAll(accessToken);
      useAuthStore.setState({ accessToken: null, csrfToken: null, user: null, expiresAt: null, isInitialized: true });
      navigate('/login', { replace: true });
    } catch (err) {
      setSessionsError(err instanceof Error ? err.message : 'Unable to revoke sessions.');
    }
  }

  return (
    <section className="space-y-6">
      <header>
        <p className="text-sm text-foreground-secondary">Customer account</p>
        <h1 className="mt-1 text-3xl font-bold text-primary">Account Settings</h1>
      </header>

      <Card className="p-5">
        <h2 className="font-semibold text-primary">Account information</h2>
        {user ? (
          <dl className="mt-4 grid gap-4 sm:grid-cols-2">
            <div><dt className="text-xs text-foreground-secondary">Email</dt><dd className="mt-1 break-all font-medium">{user.email}</dd></div>
            <div><dt className="text-xs text-foreground-secondary">Email verification</dt><dd className="mt-1">{user.isEmailVerified ? <Badge className="border-success/30 bg-success/10 text-success">Verified</Badge> : <Badge className="border-warning/30 bg-warning/10 text-warning">Pending</Badge>}</dd></div>
          </dl>
        ) : null}
      </Card>

      <Card className="p-5">
        <h2 className="font-semibold text-primary">Change password</h2>
        <form className="mt-4 max-w-lg space-y-4" onSubmit={submitPassword}>
          <FormField label="Current password" htmlFor="settings-current-password" required>
            <Input id="settings-current-password" type="password" autoComplete="current-password" value={currentPassword} onChange={(event) => setCurrentPassword(event.target.value)} required />
          </FormField>
          <FormField label="New password" htmlFor="settings-new-password" required>
            <Input id="settings-new-password" type="password" autoComplete="new-password" minLength={12} maxLength={128} value={newPassword} onChange={(event) => setNewPassword(event.target.value)} required />
          </FormField>
          <FormField label="Confirm new password" htmlFor="settings-confirm-password" required>
            <Input id="settings-confirm-password" type="password" autoComplete="new-password" minLength={12} maxLength={128} value={confirmation} onChange={(event) => setConfirmation(event.target.value)} required />
          </FormField>
          {message ? <Alert tone="success" title="Password updated">{message}</Alert> : null}
          {error ? <Alert tone="danger" title="Password change failed">{error}</Alert> : null}
          <Button type="submit" isLoading={passwordLoading}>Change password</Button>
        </form>
      </Card>

      <Card className="p-5">
        <div className="flex items-center justify-between gap-4">
          <h2 className="font-semibold text-primary">Active sessions</h2>
          {sessions.some((session) => !session.isCurrent) ? (
            <button type="button" className="text-sm font-semibold text-danger underline" onClick={() => void revokeAll()}>
              Revoke all
            </button>
          ) : null}
        </div>
        {sessionsLoading ? <p className="mt-4 text-sm text-foreground-secondary">Loading sessions…</p> : null}
        {sessionsError ? <p className="mt-4 text-sm text-danger" role="alert">{sessionsError}</p> : null}
        {!sessionsLoading && !sessionsError && sessions.length === 0 ? <p className="mt-4 text-sm text-foreground-secondary">No active session details available.</p> : null}
        <div className="mt-4 space-y-3">
          {sessions.map((session) => (
            <div key={session.id} className="flex items-center justify-between gap-4 rounded-md border border-border p-3">
              <div>
                <p className="text-sm font-medium">{session.deviceName ?? 'Unknown device'}</p>
                <p className="text-xs text-foreground-secondary">{session.isCurrent ? 'Current session' : 'Active session'}</p>
              </div>
              {!session.isCurrent ? (
                <button type="button" className="min-h-11 text-sm font-semibold text-danger underline" onClick={() => void revoke(session.id)}>
                  Revoke
                </button>
              ) : null}
            </div>
          ))}
        </div>
      </Card>
    </section>
  );
}
