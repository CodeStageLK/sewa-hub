import { useLanguage } from '@/lib/language';

export function LanguageSwitch() {
  const { language, setLanguage } = useLanguage();
  return (
    <select aria-label={language === 'si' ? 'භාෂාව' : 'Language'} value={language} onChange={(event) => setLanguage(event.target.value === 'si' ? 'si' : 'en')} className="min-h-11 rounded-md border border-border bg-card px-2 text-sm text-foreground">
      <option value="en">English</option>
      <option value="si">සිංහල</option>
    </select>
  );
}
