import { afterEach, describe, expect, it, vi } from 'vitest';
import { getCategory, getService, listCategories, listServices } from './catalog-api';

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

function mockJson(value: unknown) {
  vi.stubEnv('VITE_API_BASE_URL', 'http://example.test/api/v1');
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue(
    new Response(JSON.stringify(value), { status: 200, headers: { 'content-type': 'application/json' } }),
  ));
}

describe('catalog API client', () => {
  it('lists categories with search and pagination', async () => {
    mockJson({ items: [], pagination: { page: 2, limit: 20, total: 0, totalPages: 0 } });
    await listCategories({ page: 2, limit: 20, search: 'home' });
    expect(fetch).toHaveBeenCalledWith(
      'http://example.test/api/v1/categories?page=2&limit=20&search=home',
      expect.objectContaining({ credentials: 'include' }),
    );
  });

  it('gets a category by slug', async () => {
    mockJson({ id: '1', slug: 'home-repair', name: 'Home Repair' });
    await expect(getCategory('home-repair')).resolves.toMatchObject({ slug: 'home-repair' });
  });

  it('lists services by category and encodes the query', async () => {
    mockJson({ items: [], pagination: { page: 1, limit: 10, total: 0, totalPages: 0 } });
    await listServices({ categoryId: 'category-id', page: 1, limit: 10 });
    expect(fetch).toHaveBeenCalledWith(
      'http://example.test/api/v1/services?page=1&limit=10&categoryId=category-id',
      expect.objectContaining({ credentials: 'include' }),
    );
  });

  it('gets a service by slug', async () => {
    mockJson({ id: '2', slug: 'ac-repair', name: 'AC Repair' });
    await expect(getService('ac-repair')).resolves.toMatchObject({ slug: 'ac-repair' });
  });
});
