// @vitest-environment jsdom
import { cleanup, render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { afterEach, describe, expect, it } from 'vitest';
import { ProtectedCustomerRoute } from './ProtectedCustomerRoute';
import { useAuthStore } from '@/stores/auth-store';

afterEach(() => {
  cleanup();
  useAuthStore.setState({ accessToken: null, csrfToken: null, user: null, isInitialized: false, isLoading: false, expiresAt: null, refreshPromise: null });
});

describe('ProtectedCustomerRoute', () => {
  it('redirects an unauthenticated user to login', () => {
    useAuthStore.setState({ user: null, isInitialized: true, isLoading: false });
    render(
      <MemoryRouter initialEntries={['/dashboard']}>
        <Routes>
          <Route element={<ProtectedCustomerRoute />}>
            <Route path="/dashboard" element={<p>Dashboard</p>} />
          </Route>
          <Route path="/login" element={<p>Login page</p>} />
        </Routes>
      </MemoryRouter>,
    );
    expect(screen.getByText('Login page')).toBeTruthy();
  });

  it('allows a user with a customer role and customer profile', () => {
    useAuthStore.setState({
      isInitialized: true,
      isLoading: false,
      user: {
        id: '1',
        email: 'nimal@example.com',
        isEmailVerified: true,
        roles: ['CUSTOMER'],
        permissions: [],
        customerProfile: { firstName: 'Nimal', lastName: 'Perera' },
        providerProfile: null,
      },
    });
    render(
      <MemoryRouter initialEntries={['/dashboard']}>
        <Routes>
          <Route element={<ProtectedCustomerRoute />}>
            <Route path="/dashboard" element={<p>Dashboard</p>} />
          </Route>
        </Routes>
      </MemoryRouter>,
    );
    expect(screen.getByText('Dashboard')).toBeTruthy();
  });

  it('rejects a provider role without customer profile', () => {
    useAuthStore.setState({
      isInitialized: true,
      isLoading: false,
      user: {
        id: '2',
        email: 'provider@example.com',
        isEmailVerified: true,
        roles: ['INDIVIDUAL_PROVIDER'],
        permissions: [],
        customerProfile: null,
        providerProfile: { id: 'provider-1', providerType: 'INDIVIDUAL', verificationStatus: 'APPROVED', isActive: true },
      },
    });
    render(
      <MemoryRouter initialEntries={['/dashboard']}>
        <Routes>
          <Route element={<ProtectedCustomerRoute />}>
            <Route path="/dashboard" element={<p>Dashboard</p>} />
          </Route>
          <Route path="/login" element={<p>Login page</p>} />
        </Routes>
      </MemoryRouter>,
    );
    expect(screen.getByText('Login page')).toBeTruthy();
  });
});
