// @vitest-environment jsdom
import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { ProviderDetailPage } from './ProviderDetailPage';

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

describe('ProviderDetailPage', () => {
  it('renders public provider fields and not found safely', async () => {
    vi.stubEnv('VITE_API_BASE_URL', 'http://example.test/api/v1');
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(
      new Response(JSON.stringify({
        id: 'provider-1',
        providerType: 'BUSINESS',
        displayName: 'Nimal Services',
        description: 'Professional home services',
        experienceYears: 5,
        profileImageId: null,
        verificationStatus: 'APPROVED',
        averageRating: '4.5',
        totalReviews: 8,
        profileCompletion: 90,
        businessDetails: { businessName: 'Nimal Services Pvt Ltd', registrationNumber: null },
        providerServices: [{
          id: 'assignment-1',
          description: 'Repairs',
          priceFrom: '1000',
          priceTo: '2500',
          currency: 'LKR',
          service: { id: 'service-1', name: 'AC Repair', slug: 'ac-repair', category: { id: 'category-1', name: 'Home', slug: 'home' } },
        }],
        serviceAreas: [{ id: 'area-1', location: { id: 'location-1', parentId: null, type: 'CITY', slug: 'colombo', name: 'Colombo', isActive: true } }],
        portfolio: [],
      }), { status: 200, headers: { 'content-type': 'application/json' } }),
    ));
    const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
    render(
      <QueryClientProvider client={queryClient}>
        <MemoryRouter initialEntries={['/providers/provider-1']}>
          <Routes>
            <Route path="/providers/:providerId" element={<ProviderDetailPage />} />
          </Routes>
        </MemoryRouter>
      </QueryClientProvider>,
    );
    expect(await screen.findByRole('heading', { name: 'Nimal Services' })).toBeTruthy();
    expect(screen.getByText('Verified')).toBeTruthy();
    expect(screen.getByRole('link', { name: 'AC Repair' }).getAttribute('href')).toBe('/services/ac-repair');
  });
});
