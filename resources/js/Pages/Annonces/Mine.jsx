import { Head, Link, router } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';

const statusColors = {
    active: 'bg-green-100 text-green-700',
    pending: 'bg-yellow-100 text-yellow-700',
    sold: 'bg-gray-200 text-gray-700',
    rejected: 'bg-red-100 text-red-700',
};

export default function Mine({ annonces }) {
    const destroy = (a) => {
        if (confirm(`Supprimer l'annonce « ${a.name} » ?`)) {
            router.delete(`/annonces/${a.slug}`);
        }
    };

    return (
        <AppLayout>
            <Head title="Mes annonces" />

            <div className="flex items-center justify-between mb-6">
                <h1 className="text-xl font-bold">Mes annonces</h1>
                <Link
                    href="/annonces/deposer"
                    className="px-4 py-2 rounded-lg bg-orange-600 text-white text-sm font-medium hover:bg-orange-700"
                >
                    + Déposer une annonce
                </Link>
            </div>

            {annonces.length === 0 ? (
                <p className="text-gray-500 text-sm">Vous n'avez pas encore publié d'annonce.</p>
            ) : (
                <div className="space-y-3">
                    {annonces.map((a) => (
                        <div
                            key={a.id}
                            className="flex items-center gap-4 bg-white p-3 rounded-lg border border-gray-200"
                        >
                            <img src={a.cover} alt="" className="w-20 h-20 object-cover rounded" />
                            <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2">
                                    <span className="font-medium truncate">{a.name}</span>
                                    <span
                                        className={`text-xs px-2 py-0.5 rounded-full ${statusColors[a.status] || 'bg-gray-100'}`}
                                    >
                                        {a.status_label}
                                    </span>
                                </div>
                                <div className="text-orange-600 font-semibold text-sm">{a.formatted_price}</div>
                                <div className="text-xs text-gray-400">{a.created_at}</div>
                            </div>
                            <div className="flex gap-2 text-sm">
                                <Link
                                    href={`/annonces/${a.slug}`}
                                    className="px-3 py-1.5 rounded border border-gray-200 hover:bg-gray-50"
                                >
                                    Voir
                                </Link>
                                <Link
                                    href={`/annonces/${a.slug}/modifier`}
                                    className="px-3 py-1.5 rounded border border-gray-200 hover:bg-gray-50"
                                >
                                    Modifier
                                </Link>
                                <button
                                    onClick={() => destroy(a)}
                                    className="px-3 py-1.5 rounded border border-red-200 text-red-600 hover:bg-red-50"
                                >
                                    Supprimer
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </AppLayout>
    );
}
