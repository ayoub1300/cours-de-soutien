// app/[locale]/page.tsx
import {useTranslations} from 'next-intl';
import LanguageSwitcher from './LanguageSwitcher';
import { Link } from '@/i18n/navigation';

export default function HomePage() {
  const t = useTranslations('HomePage');

  return (
    <main style={{padding: '2rem', fontFamily: 'sans-serif'}}>
      <LanguageSwitcher />
      
      <h1>{t('title')}</h1>
      <p>{t('description')}</p>
      
      <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem' }}>
        <Link href="/signup" style={{ color: 'blue', textDecoration: 'underline' }}>
          S'inscrire
        </Link>
        <Link href="/login" style={{ color: 'blue', textDecoration: 'underline' }}>
          Se connecter
        </Link>
        <Link href="/app" style={{ color: 'blue', textDecoration: 'underline' }}>
          Page Protégée
        </Link>
        <Link href="/admin" style={{ color: 'red', textDecoration: 'underline', fontWeight: 'bold' }}>
          Espace Admin
        </Link>
      </div>
    </main>
  );
}