import { Head, Link, router, usePage } from '@inertiajs/react';
import { useState } from 'react';
import AppLayout from '@/Layouts/AppLayout';
import AnnonceCard from '@/Components/AnnonceCard';

export default function Show({ annonce, related }) {
    const { auth } = usePage().props;
    const [active, setActive] = useState(0);
    const images = annonce.images.length ? annonce.images : ['/images/no-image.png'];

    const addToCart = () => {
        router.post(`/cart/add/${annonce.id}`);
    };

    return (
        <AppLayout>
            <Head title={annonce.name} />

            <Link href="/annonces" className="text-sm text-orange-600 hover:underline">
                ← Retour aux annonces
            </Link>

            <div className="grid md:grid-cols-2 gap-8 mt-4">
                <div>
                    <div className="aspect-[4/3] bg-gray-100 rounded-lg overflow-hidden">
                        <img src={images[active]} alt={annonce.name} className="w-full h-full object-cover" />
                    </div>
                    {images.length > 1 && (
                        <div className="flex gap-2 mt-2">
                            {images.map((img, i) => (
                                <button
                                    key={i}
                                    onClick={() => setActive(i)}
                                    className={`w-16 h-16 rounded overflow-hidden border-2 ${
                                        i === active ? 'border-orange-500' : 'border-transparent'
                                    }`}
                                >
                                    <img src={img} alt="" className="w-full h-full object-cover" />
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                <div>
                    <div className="text-2xl font-bold text-orange-600">{annonce.formatted_price}</div>
                    <h1 className="text-xl font-semibold mt-1">{annonce.name}</h1>
                    {annonce.category && (
                        <Link
                            href={`/annonces?category=${annonce.category.slug}`}
                            className="inline-block mt-2 text-xs px-2 py-1 rounded-full bg-gray-100 hover:bg-gray-200"
                        >
                            {annonce.category.name}
                        </Link>
                    )}

                    <div className="mt-4 p-4 bg-white rounded-lg border border-gray-200">
                        <div className="text-sm text-gray-500">Vendeur</div>
                        <div className="font-medium">{annonce.seller.name}</div>
                        {annonce.seller.member_since && (
                            <div className="text-xs text-gray-400">Membre depuis {annonce.seller.member_since}</div>
                        )}
                    </div>

                    {auth?.user ? (
                        <button
                            onClick={addToCart}
                            className="mt-4 w-full py-3 rounded-lg bg-orange-600 text-white font-medium hover:bg-orange-700"
                        >
                            Ajouter au panier
                        </button>
                    ) : (
                        <Link
                            href="/login"
                            className="mt-4 block text-center w-full py-3 rounded-lg bg-orange-600 text-white font-medium hover:bg-orange-700"
                        >
                            Connectez-vous pour contacter le vendeur
                        </Link>
                    )}

                    <div className="mt-6">
                        <h2 className="font-semibold mb-2">Description</h2>
                        <p className="text-sm text-gray-700 whitespace-pre-line">{annonce.description}</p>
                    </div>
                </div>
            </div>

            {related.length > 0 && (
                <section className="mt-12">
                    <h2 className="font-semibold mb-3">Annonces similaires</h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {related.map((a) => (
                            <AnnonceCard key={a.id} annonce={a} />
                        ))}
                    </div>
                </section>
            )}
        </AppLayout>
    );
}
