// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { HomePage } from './home-page';
import { useThemeStore } from '@/stores/theme-store';
import { ThemeToggle } from '@/components/ui/theme-toggle';
import { portalLink, useLanguage } from '@/lib/language';

afterEach(() => { cleanup(); useThemeStore.getState().setTheme('light'); useLanguage.getState().setLanguage('en'); localStorage.removeItem('servhub-theme'); localStorage.removeItem('sewa-hub-language'); });

describe('Sewa Hub marketing page', () => {
  it('renders the introduction and customer search options', () => {
    render(<HomePage />);
    expect(screen.getByRole('heading', { name: 'Every Service. One Platform.' })).toBeTruthy();
    expect(screen.getAllByRole('link', { name: 'SEWA HUB home' })[0].querySelector('img')?.getAttribute('alt')).toBe('SEWA HUB');
    expect(screen.getByLabelText('Service')).toBeTruthy();
    expect(screen.getByLabelText('Town or area')).toBeTruthy();
    expect(screen.getByRole('link', { name: /urgent request/i })).toBeTruthy();
    expect(screen.getByRole('link', { name: /post a request/i }).getAttribute('href')).toBe('http://localhost:5174/register?lang=en');
    const mainNavigation = screen.getByRole('navigation', { name: 'Main navigation' });
    expect(mainNavigation.lastElementChild).toBe(screen.getByRole('button', { name: 'Switch to dark mode' }));
  });

  it('describes the service categories, provider plans and phased rollout', () => {
    render(<HomePage />);
    expect(screen.getByRole('heading', { name: 'Home & Property' })).toBeTruthy();
    expect(screen.getByRole('heading', { name: 'Vehicle Services' })).toBeTruthy();
    expect(screen.getByRole('heading', { name: 'Beauty & Personal Care' })).toBeTruthy();
    expect(screen.getByRole('heading', { name: 'Education & Training' })).toBeTruthy();
    expect(screen.getByRole('heading', { name: 'Events & Entertainment' })).toBeTruthy();
    expect(screen.getByRole('heading', { name: 'IT & Professional' })).toBeTruthy();
    expect(screen.getByRole('heading', { name: 'Business & Office' })).toBeTruthy();
    expect(screen.getByText('Rs. 1,500/mo')).toBeTruthy();
    expect(screen.getByText('Rs. 3,000/mo')).toBeTruthy();
    expect(screen.getByText('Rs. 5,000/mo')).toBeTruthy();
    expect(screen.getByText('Rs. 10,000/mo')).toBeTruthy();
    expect(screen.getByText(/Illustrative launch pricing/)).toBeTruthy();
    expect(screen.getByText(/Kandy, Galle, Kurunegala, Matara and Anuradhapura/)).toBeTruthy();
  });

  it('switches and saves the theme', () => {
    useThemeStore.getState().setTheme('light');
    render(<ThemeToggle />);
    expect(screen.getByRole('button', { name: 'Switch to dark mode' }).querySelector('svg')).toBeTruthy();
    expect(screen.queryByText('Dark mode')).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Switch to dark mode' }));
    expect(document.documentElement.dataset.theme).toBe('dark');
    expect(localStorage.getItem('servhub-theme')).toBe('dark');
    fireEvent.click(screen.getByRole('button', { name: 'Switch to light mode' }));
    expect(document.documentElement.dataset.theme).toBe('light');
  });

  it('switches to Sinhala and carries the language to the portal', () => {
    render(<HomePage />);
    fireEvent.change(screen.getByLabelText('Language'), { target: { value: 'si' } });
    expect(screen.getByRole('heading', { name: 'සෑම සේවාවක්ම. එකම තැනක.' })).toBeTruthy();
    expect(document.documentElement.lang).toBe('si');
    expect(localStorage.getItem('sewa-hub-language')).toBe('si');
    expect(screen.getByRole('link', { name: 'සේවා ඉල්ලීමක් පළ කරන්න' }).getAttribute('href')).toBe('http://localhost:5174/register?lang=si');
    const url = new URL(portalLink('http://localhost:5174', '/search?category=abc', 'si', 'ජලනල'));
    expect(url.searchParams.get('category')).toBe('abc');
    expect(url.searchParams.get('q')).toBe('ජලනල');
    expect(url.searchParams.get('lang')).toBe('si');
  });
});
