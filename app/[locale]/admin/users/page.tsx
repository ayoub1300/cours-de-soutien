// app/[locale]/admin/users/page.tsx
'use client';

import { useState } from 'react';
import { createStaffUser } from './actions';

export default function UsersPage() {
  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    
    const formData = new FormData(e.currentTarget);
    const result = await createStaffUser(formData);

    if (result.error) {
      setMessage(result.error);
      setIsError(true);
    } else {
      setMessage(result.success || 'Créé !');
      setIsError(false);
      (e.target as HTMLFormElement).reset(); // Vider le formulaire
    }
    setLoading(false);
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Gestion des Utilisateurs</h1>

      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 mb-8 max-w-2xl">
        <h2 className="text-lg font-semibold mb-4">Créer un Professeur ou un Staff</h2>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm text-gray-600 mb-1">Nom complet</label>
            <input type="text" name="fullName" className="border p-2 rounded w-full" required />
          </div>
          <div>
            <label className="block text-sm text-gray-600 mb-1">Téléphone</label>
            <input type="tel" name="phone" className="border p-2 rounded w-full" required />
          </div>
          <div>
            <label className="block text-sm text-gray-600 mb-1">Email (pour se connecter)</label>
            <input type="email" name="email" className="border p-2 rounded w-full" required />
          </div>
          <div>
            <label className="block text-sm text-gray-600 mb-1">Mot de passe provisoire</label>
            <input type="text" name="password" className="border p-2 rounded w-full" placeholder="Ex: Prof1234!" required />
          </div>
          <div>
            <label className="block text-sm text-gray-600 mb-1">Rôle</label>
            <select name="role" className="border p-2 rounded w-full" required>
              <option value="teacher">Professeur</option>
              <option value="staff">Staff (Secrétariat)</option>
            </select>
          </div>
          <div className="flex items-end">
            <button 
              type="submit" 
              disabled={loading}
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 w-full disabled:bg-gray-400"
            >
              {loading ? 'Création...' : 'Créer le compte'}
            </button>
          </div>
        </form>
        
        {message && (
          <p className={`mt-4 p-3 rounded ${isError ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>
            {message}
          </p>
        )}
      </div>
    </div>
  );
}