// app/[locale]/admin/offerings/page.tsx
'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@/lib/supabase/client';

export default function OfferingsPage() {
  const [offerings, setOfferings] = useState<any[]>([]);
  const [levels, setLevels] = useState<any[]>([]);
  const [subjects, setSubjects] = useState<any[]>([]);
  const [streams, setStreams] = useState<any[]>([]);

  // État du formulaire
  const [levelId, setLevelId] = useState('');
  const [subjectId, setSubjectId] = useState('');
  const [streamId, setStreamId] = useState('');
  const [priceMonth, setPriceMonth] = useState('');
  const [priceTrimester, setPriceTrimester] = useState('');
  const [loading, setLoading] = useState(true);
  
  const supabase = createClient();

  // Charger toutes les données nécessaires
  const fetchData = async () => {
    setLoading(true);
    const [levelsRes, subjectsRes, streamsRes, offeringsRes] = await Promise.all([
      supabase.from('levels').select('*').order('year_number'),
      supabase.from('subjects').select('*').order('name_fr'),
      supabase.from('streams').select('*').order('name_fr'),
      supabase.from('offerings').select('*').order('created_at', { ascending: false })
    ]);

    if (levelsRes.data) setLevels(levelsRes.data);
    if (subjectsRes.data) setSubjects(subjectsRes.data);
    if (streamsRes.data) setStreams(streamsRes.data);
    if (offeringsRes.data) setOfferings(offeringsRes.data);
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // On prépare l'objet à envoyer
    const newOffering = {
      level_id: levelId,
      subject_id: subjectId,
      stream_id: streamId === '' ? null : streamId, // Si vide, on envoie null (pour le collège)
      price_month: Number(priceMonth),
      price_trimester: Number(priceTrimester),
    };

    const { error } = await supabase.from('offerings').insert(newOffering);

    if (error) {
      alert('Erreur : ' + error.message);
    } else {
      // Réinitialiser le formulaire
      setLevelId('');
      setSubjectId('');
      setStreamId('');
      setPriceMonth('');
      setPriceTrimester('');
      fetchData();
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Voulez-vous vraiment supprimer cette offre ?')) {
      await supabase.from('offerings').delete().eq('id', id);
      fetchData();
    }
  };

  // Petites fonctions pour afficher les noms au lieu des ID dans le tableau
  const getLevelName = (id: string) => levels.find(l => l.id === id)?.name_fr || '';
  const getSubjectName = (id: string) => subjects.find(s => s.id === id)?.name_fr || '';
  const getStreamName = (id: string) => id ? streams.find(s => s.id === id)?.name_fr || '' : 'Aucune';

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Offres & Prix</h1>

      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 mb-8">
        <h2 className="text-lg font-semibold mb-4">Créer une nouvelle offre</h2>
        <form onSubmit={handleAdd} className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
          
          <div>
            <label className="block text-sm text-gray-600 mb-1">Niveau</label>
            <select value={levelId} onChange={(e) => setLevelId(e.target.value)} className="border p-2 rounded w-full" required>
              <option value="">-- Choisir un niveau --</option>
              {levels.map(l => <option key={l.id} value={l.id}>{l.name_fr}</option>)}
            </select>
          </div>

          <div>
            <label className="block text-sm text-gray-600 mb-1">Matière</label>
            <select value={subjectId} onChange={(e) => setSubjectId(e.target.value)} className="border p-2 rounded w-full" required>
              <option value="">-- Choisir une matière --</option>
              {subjects.map(s => <option key={s.id} value={s.id}>{s.name_fr}</option>)}
            </select>
          </div>

          <div>
            <label className="block text-sm text-gray-600 mb-1">Filière (Optionnel)</label>
            <select value={streamId} onChange={(e) => setStreamId(e.target.value)} className="border p-2 rounded w-full">
              <option value="">-- Toutes / Aucune --</option>
              {streams.map(s => <option key={s.id} value={s.id}>{s.name_fr}</option>)}
            </select>
          </div>

          <div>
            <label className="block text-sm text-gray-600 mb-1">Prix / Mois (DA)</label>
            <input type="number" value={priceMonth} onChange={(e) => setPriceMonth(e.target.value)} className="border p-2 rounded w-full" placeholder="Ex: 1500" required />
          </div>

          <div>
            <label className="block text-sm text-gray-600 mb-1">Prix / Trimestre (DA)</label>
            <input type="number" value={priceTrimester} onChange={(e) => setPriceTrimester(e.target.value)} className="border p-2 rounded w-full" placeholder="Ex: 4000" required />
          </div>

          <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 h-[42px]">
            Ajouter l'offre
          </button>
        </form>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-x-auto">
        <table className="w-full text-left border-collapse whitespace-nowrap">
          <thead>
            <tr className="bg-gray-50 border-b">
              <th className="p-4 font-semibold text-gray-600">Niveau</th>
              <th className="p-4 font-semibold text-gray-600">Matière</th>
              <th className="p-4 font-semibold text-gray-600">Filière</th>
              <th className="p-4 font-semibold text-gray-600">Prix / Mois</th>
              <th className="p-4 font-semibold text-gray-600">Prix / Trimestre</th>
              <th className="p-4 font-semibold text-gray-600">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={6} className="p-4 text-center text-gray-500">Chargement...</td></tr>
            ) : offerings.length === 0 ? (
              <tr><td colSpan={6} className="p-4 text-center text-gray-500">Aucune offre pour le moment.</td></tr>
            ) : (
              offerings.map((offering) => (
                <tr key={offering.id} className="border-b hover:bg-gray-50">
                  <td className="p-4">{getLevelName(offering.level_id)}</td>
                  <td className="p-4">{getSubjectName(offering.subject_id)}</td>
                  <td className="p-4">{getStreamName(offering.stream_id)}</td>
                  <td className="p-4">{offering.price_month} DA</td>
                  <td className="p-4">{offering.price_trimester} DA</td>
                  <td className="p-4">
                    <button onClick={() => handleDelete(offering.id)} className="text-red-500 hover:text-red-700 font-medium">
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