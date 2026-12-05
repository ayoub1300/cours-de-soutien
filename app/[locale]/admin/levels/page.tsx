// app/[locale]/admin/levels/page.tsx
'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@/lib/supabase/client';

export default function LevelsPage() {
  const [levels, setLevels] = useState<any[]>([]);
  const [cycle, setCycle] = useState('middle'); // 'middle' ou 'high'
  const [yearNumber, setYearNumber] = useState(1);
  const [nameFr, setNameFr] = useState('');
  const [nameAr, setNameAr] = useState('');
  const [loading, setLoading] = useState(true);
  
  const supabase = createClient();

  // Fonction pour récupérer les niveaux depuis Supabase
  const fetchLevels = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('levels')
      .select('*')
      .order('cycle')
      .order('year_number');
      
    if (data) setLevels(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchLevels();
  }, []);

  // Fonction pour ajouter un niveau
  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    const { error } = await supabase.from('levels').insert({
      cycle,
      year_number: yearNumber,
      name_fr: nameFr,
      name_ar: nameAr,
    });

    if (error) {
      alert('Erreur : ' + error.message);
    } else {
      setNameFr('');
      setNameAr('');
      fetchLevels(); // Rafraîchir la liste
    }
  };

  // Fonction pour supprimer un niveau
  const handleDelete = async (id: string) => {
    if (window.confirm('Voulez-vous vraiment supprimer ce niveau ?')) {
      await supabase.from('levels').delete().eq('id', id);
      fetchLevels();
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Gestion des Niveaux</h1>

      {/* Formulaire d'ajout */}
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 mb-8">
        <h2 className="text-lg font-semibold mb-4">Ajouter un niveau</h2>
        <form onSubmit={handleAdd} className="flex flex-wrap gap-4 items-end">
          <div>
            <label className="block text-sm text-gray-600 mb-1">Cycle</label>
            <select 
              value={cycle} 
              onChange={(e) => setCycle(e.target.value)}
              className="border p-2 rounded"
            >
              <option value="middle">Collège (Moyen)</option>
              <option value="high">Lycée (Secondaire)</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm text-gray-600 mb-1">Année (1, 2, 3...)</label>
            <input 
              type="number" 
              value={yearNumber} 
              onChange={(e) => setYearNumber(Number(e.target.value))}
              className="border p-2 rounded w-24"
              min="1" max="4" required
            />
          </div>

          <div>
            <label className="block text-sm text-gray-600 mb-1">Nom en Français</label>
            <input 
              type="text" 
              value={nameFr} 
              onChange={(e) => setNameFr(e.target.value)}
              className="border p-2 rounded"
              placeholder="Ex: 1ère année secondaire"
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
              placeholder="Ex: السنة الأولى ثانوي"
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

      {/* Tableau des niveaux */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b">
              <th className="p-4 font-semibold text-gray-600">Cycle</th>
              <th className="p-4 font-semibold text-gray-600">Année</th>
              <th className="p-4 font-semibold text-gray-600">Nom (FR)</th>
              <th className="p-4 font-semibold text-gray-600">Nom (AR)</th>
              <th className="p-4 font-semibold text-gray-600">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={5} className="p-4 text-center text-gray-500">Chargement...</td></tr>
            ) : levels.length === 0 ? (
              <tr><td colSpan={5} className="p-4 text-center text-gray-500">Aucun niveau pour le moment.</td></tr>
            ) : (
              levels.map((level) => (
                <tr key={level.id} className="border-b hover:bg-gray-50">
                  <td className="p-4">{level.cycle === 'middle' ? 'Collège' : 'Lycée'}</td>
                  <td className="p-4">{level.year_number}</td>
                  <td className="p-4">{level.name_fr}</td>
                  <td className="p-4 text-right" dir="rtl">{level.name_ar}</td>
                  <td className="p-4">
                    <button 
                      onClick={() => handleDelete(level.id)}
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