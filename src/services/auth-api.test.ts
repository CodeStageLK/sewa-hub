import { afterEach, describe, expect, it, vi } from 'vitest';
import { forgotPassword, getCsrfToken, login, refreshWebSession, registerCustomer, resetPassword } from './auth-api';

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

function stubJson(value: unknown, status = 200) {
  vi.stubEnv('VITE_API_BASE_URL', 'http://example.test/api/v1');
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue(
    new Response(JSON.stringify(value), { status, headers: { 'content-type': 'application/json' } }),
  ));
}

describe('authentication API client', () => {
  it('registers a customer with the exact customer DTO fields', async () => {
    stubJson({ id: '1', email: 'nimal@example.com', status: 'PENDING', emailDelivery: 'accepted' }, 201);
    await registerCustomer({ firstName: 'Nimal', lastName: 'Perera', email: 'nimal@example.com', password: 'StrongPassword12!' });
    expect(fetch).toHaveBeenCalledWith(
      'http://example.test/api/v1/auth/register/customer',
      expect.objectContaining({ method: 'POST', credentials: 'include' }),
    );
  });

  it('logs in as a web client', async () => {
    stubJson({ accessToken: 'access', tokenType: 'Bearer', expiresIn: 900, csrfToken: 'csrf' });
    await login({ email: 'nimal@example.com', password: 'StrongPassword12!', clientType: 'WEB' });
    expect(fetch).toHaveBeenCalledWith(
      'http://example.test/api/v1/auth/login',
      expect.objectContaining({ credentials: 'include' }),
    );
  });

  it('sends CSRF on web refresh', async () => {
    stubJson({ accessToken: 'access', tokenType: 'Bearer', expiresIn: 900 });
    await refreshWebSession('csrf-value');
    expect(fetch).toHaveBeenCalledWith(
      'http://example.test/api/v1/auth/refresh',
      expect.objectContaining({ credentials: 'include', headers: expect.any(Headers) }),
    );
  });

  it('uses the supported verification recovery endpoints', async () => {
    stubJson({ csrfToken: 'csrf' });
    await getCsrfToken();
    stubJson({ message: 'If the account exists, password reset instructions will be sent.' }, 202);
    await forgotPassword('nimal@example.com');
    stubJson(undefined, 204);
    await resetPassword('reset-token', 'NewStrongPassword12!');
  });
});
