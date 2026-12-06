import { Moon, Sun } from 'lucide-react';
import { useThemeStore } from '@/stores/theme-store';
import { useLanguage } from '@/lib/language';

export function ThemeToggle() {
  const { theme, toggleTheme } = useThemeStore();
  const next = theme === 'light' ? 'dark' : 'light';
  const { language } = useLanguage();
  const label = language === 'si' ? (next === 'dark' ? 'අඳුරු තේමාවට මාරු වන්න' : 'දීප්තිමත් තේමාවට මාරු වන්න') : `Switch to ${next} mode`;
  const Icon = theme === 'light' ? Moon : Sun;
  return <button type="button" onClick={toggleTheme} aria-label={label} title={label} className="inline-grid h-11 w-11 shrink-0 place-items-center rounded-full border border-border bg-card text-foreground shadow-sm hover:bg-muted">
    <Icon aria-hidden="true" size={20} />
  </button>;
}
