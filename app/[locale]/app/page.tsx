// app/[locale]/app/page.tsx
import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import LogoutButton from './LogoutButton';

// Cette ligne dit à Next.js : "Ne garde pas cette page en mémoire, recharge à chaque fois"
export const dynamic = 'force-dynamic';

export default async function ProtectedPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect('/login');
  }

  // On ajoute "error" pour capturer un éventuel problème
  const { data: profile, error } = await supabase
    .from('profiles')
    .select('full_name, role')
    .eq('id', user.id)
    .single();

  return (
    <div style={{ padding: '2rem' }}>
      <h1>Page protégée</h1>
      <p>Bienvenue, {profile?.full_name || user.email} !</p>
      <p>Votre rôle : {profile?.role || 'Non trouvé'}</p>
      
      {/* Si la base de données refuse l'accès, on affiche l'erreur en rouge */}
      {error && <p style={{ color: 'red' }}>Erreur DB : {error.message}</p>}
      
      <LogoutButton />
    </div>
  );
}