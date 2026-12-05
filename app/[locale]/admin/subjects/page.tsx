// app/[locale]/admin/subjects/page.tsx
'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@/lib/supabase/client';

export default function SubjectsPage() {
  const [subjects, setSubjects] = useState<any[]>([]);
  const [nameFr, setNameFr] = useState('');
  const [nameAr, setNameAr] = useState('');
  const [loading, setLoading] = useState(true);
  
  const supabase = createClient();

  const fetchSubjects = async () => {
    setLoading(true);
    const { data } = await supabase.from('subjects').select('*').order('created_at');
    if (data) setSubjects(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchSubjects();
  }, []);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    const { error } = await supabase.from('subjects').insert({
      name_fr: nameFr,
      name_ar: nameAr,
    });

    if (error) {
      alert('Erreur : ' + error.message);
    } else {
      setNameFr('');
      setNameAr('');
      fetchSubjects();
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Voulez-vous vraiment supprimer cette matière ?')) {
      await supabase.from('subjects').delete().eq('id', id);
      fetchSubjects();
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Gestion des Matières</h1>

      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 mb-8">
        <h2 className="text-lg font-semibold mb-4">Ajouter une matière</h2>
        <form onSubmit={handleAdd} className="flex flex-wrap gap-4 items-end">
          <div>
            <label className="block text-sm text-gray-600 mb-1">Nom en Français</label>
            <input 
              type="text" 
              value={nameFr} 
              onChange={(e) => setNameFr(e.target.value)}
              className="border p-2 rounded"
              placeholder="Ex: Mathématiques"
              required
            />
          </div>

          <div>
            <label className="block text-sm text-gray-600 mb-1">Nom en Arabe</label>
            <input 
              type="text" 
              value={nameAr} 
              onChange={(e) => setNameAr(e.target.value)}
              className="border p-2 rounded text-right"
              placeholder="Ex: الرياضيات"
              dir="rtl"
              required
            />
          </div>

          <button 
            type="submit" 
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Ajouter
          </button>
        </form>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b">
              <th className="p-4 font-semibold text-gray-600">Nom (FR)</th>
              <th className="p-4 font-semibold text-gray-600">Nom (AR)</th>
              <th className="p-4 font-semibold text-gray-600">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={3} className="p-4 text-center text-gray-500">Chargement...</td></tr>
            ) : subjects.length === 0 ? (
              <tr><td colSpan={3} className="p-4 text-center text-gray-500">Aucune matière pour le moment.</td></tr>
            ) : (
              subjects.map((subject) => (
                <tr key={subject.id} className="border-b hover:bg-gray-50">
                  <td className="p-4">{subject.name_fr}</td>
                  <td className="p-4 text-right" dir="rtl">{subject.name_ar}</td>
                  <td className="p-4">
                    <button 
                      onClick={() => handleDelete(subject.id)}
                      className="text-red-500 hover:text-red-700 font-medium"
                    >
                      Supprimer
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}