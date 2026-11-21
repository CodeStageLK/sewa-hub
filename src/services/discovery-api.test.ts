import { afterEach, describe, expect, it, vi } from 'vitest';
import { listDistricts, searchLocations, searchProviders } from './discovery-api';

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

function stubResponse(value: unknown) {
  vi.stubEnv('VITE_API_BASE_URL', 'http://example.test/api/v1');
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue(
    new Response(JSON.stringify(value), { status: 200, headers: { 'content-type': 'application/json' } }),
  ));
}

describe('provider discovery API', () => {
  it('uses only documented provider search parameters', async () => {
    stubResponse({ items: [], pagination: { page: 1, limit: 20, total: 0, totalPages: 0 } });
    await searchProviders({ keyword: 'plumber', provinceId: 'province-1', minRating: 4, sort: 'rating', page: 2 });
    const requestUrl = vi.mocked(fetch).mock.calls[0]?.[0];
    expect(String(requestUrl)).toContain('/providers/search?');
    expect(String(requestUrl)).toContain('keyword=plumber');
    expect(String(requestUrl)).toContain('provinceId=province-1');
    expect(String(requestUrl)).toContain('minRating=4');
    expect(String(requestUrl)).toContain('page=2');
    expect(String(requestUrl)).toContain('sort=rating');
  });

  it('loads districts for a province', async () => {
    stubResponse([]);
    await listDistricts('western');
    expect(fetch).toHaveBeenCalledWith(
      'http://example.test/api/v1/locations/provinces/western/districts',
      expect.objectContaining({ credentials: 'include' }),
    );
  });

  it('searches locations with supported type and search fields', async () => {
    stubResponse({ items: [], pagination: { page: 1, limit: 20, total: 0, totalPages: 0 } });
    await searchLocations('Colombo', 'CITY');
    expect(fetch).toHaveBeenCalledWith(
      'http://example.test/api/v1/locations/search?page=1&limit=20&search=Colombo&type=CITY',
      expect.objectContaining({ credentials: 'include' }),
    );
  });
});
