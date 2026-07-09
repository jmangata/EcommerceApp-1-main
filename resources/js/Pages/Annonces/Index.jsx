import { Head, router } from '@inertiajs/react';
import { useState } from 'react';
import AppLayout from '@/Layouts/AppLayout';
import AnnonceCard from '@/Components/AnnonceCard';
import Pagination from '@/Components/Pagination';

export default function Index({ annonces, categories, filters }) {
    const [q, setQ] = useState(filters.q || '');

    const applyFilters = (overrides = {}) => {
        router.get(
            '/annonces',
            {
                q,
                category: filters.category,
                sort: filters.sort,
                ...overrides,
            },
            { preserveState: true, preserveScroll: true },
        );
    };

    const submitSearch = (e) => {
        e.preventDefault();
        applyFilters({ q });
    };

    return (
        <AppLayout>
            <Head title="Annonces" />

            <div className="flex flex-col md:flex-row gap-6">
                <aside className="md:w-56 shrink-0 space-y-6">
                    <form onSubmit={submitSearch} className="space-y-2">
                        <label className="text-sm font-medium">Recherche</label>
                        <input
                            value={q}
                            onChange={(e) => setQ(e.target.value)}
                            className="w-full rounded-lg border-gray-300 focus:border-orange-500 focus:ring-orange-500"
                            placeholder="Mot-clé"
                        />
                    </form>

                    <div>
                        <div className="text-sm font-medium mb-2">Catégories</div>
                        <ul className="space-y-1 text-sm">
                            <li>
                                <button
                                    onClick={() => applyFilters({ category: undefined })}
                                    className={`hover:text-orange-600 ${!filters.category ? 'text-orange-600 font-medium' : ''}`}
                                >
                                    Toutes
                                </button>
                            </li>
                            {categories.map((c) => (
                                <li key={c.id}>
                                    <button
                                        onClick={() => applyFilters({ category: c.slug })}
                                        className={`hover:text-orange-600 ${filters.category === c.slug ? 'text-orange-600 font-medium' : ''}`}
                                    >
                                        {c.name}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>
                </aside>

                <div className="flex-1">
                    <div className="flex items-center justify-between mb-4">
                        <p className="text-sm text-gray-500">{annonces.total} annonce(s)</p>
                        <select
                            value={filters.sort}
                            onChange={(e) => applyFilters({ sort: e.target.value })}
                            className="rounded-lg border-gray-300 text-sm focus:border-orange-500 focus:ring-orange-500"
                        >
                            <option value="newest">Plus récentes</option>
                            <option value="price_asc">Prix croissant</option>
                            <option value="price_desc">Prix décroissant</option>
                        </select>
                    </div>

                    {annonces.data.length === 0 ? (
                        <p className="text-gray-500 text-sm">Aucune annonce ne correspond à votre recherche.</p>
                    ) : (
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                            {annonces.data.map((a) => (
                                <AnnonceCard key={a.id} annonce={a} />
                            ))}
                        </div>
                    )}

                    <Pagination links={annonces.links} />
                </div>
            </div>
        </AppLayout>
    );
}
