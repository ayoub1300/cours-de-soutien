// app/[locale]/app/page.tsx
import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import LogoutButton from './LogoutButton';

export const dynamic = 'force-dynamic';

export default async function ProtectedPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect('/login');
  }

  const { data: profile } = await supabase
    .from('profiles')
    .select('full_name, role')
    .eq('id', user.id)
    .single();

  return (
    <div className="min-h-screen p-8 flex flex-col items-center justify-center">
      <div className="bg-white p-8 rounded-lg shadow-md max-w-md w-full text-center">
        <h1 className="text-2xl font-bold mb-4">Page protégée</h1>
        <p className="text-gray-700">Bienvenue, <strong>{profile?.full_name || user.email}</strong> !</p>
        <p className="text-gray-500 mb-6">Votre rôle : {profile?.role}</p>
        <LogoutButton />
      </div>
    </div>
  );
}