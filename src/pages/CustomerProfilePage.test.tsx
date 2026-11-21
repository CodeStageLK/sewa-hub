// @vitest-environment jsdom
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { CustomerProfilePage } from './CustomerProfilePage';
import { useAuthStore } from '@/stores/auth-store';

afterEach(() => {
  cleanup();
  useAuthStore.setState({ user: null, isInitialized: false, isLoading: false });
});

describe('CustomerProfilePage', () => {
  it('shows only customer fields returned by the authentication API', () => {
    useAuthStore.setState({
      user: {
        id: 'customer-1',
        email: 'nimal@example.com',
        isEmailVerified: true,
        roles: ['CUSTOMER'],
        permissions: [],
        customerProfile: { firstName: 'Nimal', lastName: 'Perera' },
        providerProfile: null,
      },
    });
    render(<CustomerProfilePage />);
    expect(screen.getByText('Nimal')).toBeTruthy();
    expect(screen.getByText('Perera')).toBeTruthy();
    expect(screen.getByText('nimal@example.com')).toBeTruthy();
    expect(screen.getByText('Verified')).toBeTruthy();
  });

  it('clearly states that profile editing is unavailable', () => {
    useAuthStore.setState({
      user: {
        id: 'customer-1',
        email: 'nimal@example.com',
        isEmailVerified: false,
        roles: ['CUSTOMER'],
        permissions: [],
        customerProfile: { firstName: 'Nimal', lastName: 'Perera' },
        providerProfile: null,
      },
    });
    render(<CustomerProfilePage />);
    expect(screen.getByText(/does not provide a customer profile update endpoint/i)).toBeTruthy();
  });
});
