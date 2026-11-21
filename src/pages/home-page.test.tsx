// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { HomePage } from './home-page';
import { useThemeStore } from '@/stores/theme-store';

afterEach(() => { cleanup(); useThemeStore.getState().setTheme('light'); localStorage.removeItem('servhub-theme'); });

describe('customer application shell', () => {
  it('renders the SERV HUB introduction', () => {
    render(<HomePage />);
    expect(screen.getByRole('heading', { name: 'Every Service. One Platform.' })).toBeTruthy();
    expect(screen.getByRole('link', { name: 'SERVE HUB home' }).querySelector('img')?.getAttribute('alt')).toBe('SERVE HUB');
  });

  it('switches and saves the theme', () => {
    useThemeStore.getState().setTheme('light');
    render(<HomePage />);
    fireEvent.click(screen.getByRole('button', { name: 'Switch to dark mode' }));
    expect(document.documentElement.dataset.theme).toBe('dark');
    expect(localStorage.getItem('servhub-theme')).toBe('dark');
    fireEvent.click(screen.getByRole('button', { name: 'Switch to light mode' }));
    expect(document.documentElement.dataset.theme).toBe('light');
  });
});
