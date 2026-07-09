import { Head, Link, router } from '@inertiajs/react';
import { useState } from 'react';
import AppLayout from '@/Layouts/AppLayout';
import AnnonceCard from '@/Components/AnnonceCard';

export default function Home({ recentAnnonces, categories }) {
    const [q, setQ] = useState('');

    const search = (e) => {
        e.preventDefault();
        router.get('/annonces', { q }, { preserveState: true });
    };

    return (
        <AppLayout>
            <Head title="Accueil" />

            <section className="bg-white rounded-xl border border-gray-200 p-8 text-center mb-8">
                <h1 className="text-2xl md:text-3xl font-bold mb-2">
                    Achetez et vendez près de chez vous
                </h1>
                <p className="text-gray-500 mb-6">
                    Des milliers de petites annonces à portée de clic.
                </p>
                <form onSubmit={search} className="flex max-w-xl mx-auto gap-2">
                    <input
                        value={q}
                        onChange={(e) => setQ(e.target.value)}
                        placeholder="Que recherchez-vous ?"
                        className="flex-1 rounded-lg border-gray-300 focus:border-orange-500 focus:ring-orange-500"
                    />
                    <button className="px-5 rounded-lg bg-orange-600 text-white font-medium hover:bg-orange-700">
                        Rechercher
                    </button>
                </form>
            </section>

            {categories.length > 0 && (
                <section className="mb-10">
                    <h2 className="font-semibold mb-3">Catégories</h2>
                    <div className="flex flex-wrap gap-2">
                        {categories.map((c) => (
                            <Link
                                key={c.id}
                                href={`/annonces?category=${c.slug}`}
                                className="px-3 py-1.5 rounded-full bg-white border border-gray-200 text-sm hover:border-orange-400"
                            >
                                {c.name} <span className="text-gray-400">({c.count})</span>
                            </Link>
                        ))}
                    </div>
                </section>
            )}

            <section>
                <div className="flex items-center justify-between mb-3">
                    <h2 className="font-semibold">Dernières annonces</h2>
                    <Link href="/annonces" className="text-sm text-orange-600 hover:underline">
                        Voir tout
                    </Link>
                </div>
                {recentAnnonces.length === 0 ? (
                    <p className="text-gray-500 text-sm">Aucune annonce pour le moment.</p>
                ) : (
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {recentAnnonces.map((a) => (
                            <AnnonceCard key={a.id} annonce={a} />
                        ))}
                    </div>
                )}
            </section>
        </AppLayout>
    );
}
