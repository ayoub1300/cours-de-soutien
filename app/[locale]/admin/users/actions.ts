// app/[locale]/admin/users/actions.ts
'use server';

import { createAdminClient } from '@/lib/supabase/admin';
import { createClient } from '@/lib/supabase/server';

export async function createStaffUser(formData: FormData) {
  const supabase = await createClient();
  
  // 1. Vérifier que celui qui fait l'action est bien un admin
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: 'Non autorisé' };

  const { data: profile } = await supabase.from('profiles').select('role').eq('id', user.id).single();
  if (profile?.role !== 'admin') return { error: 'Action réservée aux admins' };

  // 2. Récupérer les données du formulaire
  const email = formData.get('email') as string;
  const password = formData.get('password') as string;
  const fullName = formData.get('fullName') as string;
  const phone = formData.get('phone') as string;
  const role = formData.get('role') as string;

  // 3. Utiliser le client admin pour créer l'utilisateur sans le déconnecter
  const adminClient = createAdminClient();
  const { error } = await adminClient.auth.admin.createUser({
    email,
    password,
    email_confirm: true, // On confirme l'email automatiquement
    user_metadata: {
      full_name: fullName,
      phone: phone,
      role: role,
    },
  });

  if (error) return { error: error.message };
  
  return { success: 'Utilisateur créé avec succès !' };
}