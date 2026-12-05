// app/[locale]/admin/page.tsx
export default function AdminDashboard() {
  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Tableau de bord</h1>
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <p className="text-gray-600">
          Bienvenue dans ton espace d'administration. Utilise le menu de gauche pour gérer ton catalogue et tes utilisateurs.
        </p>
      </div>
    </div>
  );
}