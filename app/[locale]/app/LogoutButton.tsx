// app/[locale]/app/LogoutButton.tsx
'use client';

import { createClient } from '@/lib/supabase/client';
import { useRouter } from '@/i18n/navigation';

export default function LogoutButton() {
  const supabase = createClient();
  const router = useRouter();

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push('/login');
  };

  return <button onClick={handleLogout}>Se déconnecter</button>;
}