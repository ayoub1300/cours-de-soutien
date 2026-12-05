// app/[locale]/admin/streams/page.tsx
'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@/lib/supabase/client';

export default function StreamsPage() {
  const [streams, setStreams] = useState<any[]>([]);
  const [nameFr, setNameFr] = useState('');
  const [nameAr, setNameAr] = useState('');
  const [loading, setLoading] = useState(true);
  
  const supabase = createClient();

  const fetchStreams = async () => {
    setLoading(true);
    const { data } = await supabase.from('streams').select('*').order('created_at');
    if (data) setStreams(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchStreams();
  }, []);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    const { error } = await supabase.from('streams').insert({
      name_fr: nameFr,
      name_ar: nameAr,
    });

    if (error) {
      alert('Erreur : ' + error.message);
    } else {
      setNameFr('');
      setNameAr('');
      fetchStreams();
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Voulez-vous vraiment supprimer cette filière ?')) {
      await supabase.from('streams').delete().eq('id', id);
      fetchStreams();
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Gestion des Filières</h1>

      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 mb-8">
        <h2 className="text-lg font-semibold mb-4">Ajouter une filière</h2>
        <form onSubmit={handleAdd} className="flex flex-wrap gap-4 items-end">
          <div>
            <label className="block text-sm text-gray-600 mb-1">Nom en Français</label>
            <input 
              type="text" 
              value={nameFr} 
              onChange={(e) => setNameFr(e.target.value)}
              className="border p-2 rounded"
              placeholder="Ex: Sciences Expérimentales"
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
              placeholder="Ex: علوم تجريبية"
              dir="rtl"
              required
            />
          </div>

          <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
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
            ) : streams.length === 0 ? (
              <tr><td colSpan={3} className="p-4 text-center text-gray-500">Aucune filière pour le moment.</td></tr>
            ) : (
              streams.map((stream) => (
                <tr key={stream.id} className="border-b hover:bg-gray-50">
                  <td className="p-4">{stream.name_fr}</td>
                  <td className="p-4 text-right" dir="rtl">{stream.name_ar}</td>
                  <td className="p-4">
                    <button onClick={() => handleDelete(stream.id)} className="text-red-500 hover:text-red-700 font-medium">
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