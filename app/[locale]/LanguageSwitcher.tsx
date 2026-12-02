'use client';

import {usePathname, useRouter} from '@/i18n/navigation';
import {useLocale} from 'next-intl';

export default function LanguageSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const switchLocale = (newLocale: string) => {
    router.replace(pathname, {locale: newLocale});
  };

  return (
    <div style={{display: 'flex', gap: '1rem', padding: '1rem'}}>
      <button onClick={() => switchLocale('fr')} disabled={locale === 'fr'}>
        Français
      </button>
      <button onClick={() => switchLocale('ar')} disabled={locale === 'ar'}>
        العربية
      </button>
    </div>
  );
}