// app/[locale]/admin/layout.tsx
import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import { Link } from '@/i18n/navigation';
import LogoutButton from '../app/LogoutButton';

export default async function AdminLayout({
  children,
  params
}: {
  children: React.ReactNode;
  params: Promise<{locale: string}>;
}) {
  const { locale } = await params;
  const supabase = await createClient();
  
  // On vérifie qui est connecté
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/login');

  // On vérifie son rôle
  const { data: profile } = await supabase
    .from('profiles')
    .select('role, full_name')
    .eq('id', user.id)
    .single();

  // Si ce n'est pas un admin, on le renvoie vers sa page protégée normale
  if (profile?.role !== 'admin') {
    redirect('/app');
  }

  // Le menu de navigation pour l'admin
  const menuItems = [
    { href: '/admin', label: 'Tableau de bord' },
    { href: '/admin/levels', label: 'Niveaux' },
    { href: '/admin/streams', label: 'Filières' },
    { href: '/admin/subjects', label: 'Matières' },
    { href: '/admin/offerings', label: 'Offres & Prix' },
    { href: '/admin/users', label: 'Utilisateurs' },
  ];

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Menu de gauche (Sidebar) */}
      <aside className="w-64 bg-white shadow-md flex flex-col justify-between">
        <div>
          <div className="p-4 border-b bg-gray-50">
            <h2 className="text-xl font-bold text-gray-800">Espace Admin</h2>
            <p className="text-sm text-gray-500">{profile?.full_name}</p>
          </div>
          <nav className="p-4 flex flex-col gap-2">
            {menuItems.map((item) => (
              <Link 
                key={item.href} 
                href={item.href}
                className="p-2 rounded hover:bg-blue-50 text-gray-700 hover:text-blue-600 font-medium transition"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="p-4 border-t">
          <Link href="/" className="block text-sm text-blue-500 mb-4 hover:underline">
            &larr; Retour au site
          </Link>
          <LogoutButton />
        </div>
      </aside>

      {/* Contenu de la page (à droite) */}
      <main className="flex-1 p-8">
        {children}
      </main>
    </div>
  );
}