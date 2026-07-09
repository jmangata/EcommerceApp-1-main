import { Head, useForm, Link } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';

export default function Create({ categories }) {
    const { data, setData, post, processing, errors } = useForm({
        name: '',
        category_id: '',
        price: '',
        short_description: '',
        description: '',
        images: [],
    });

    const submit = (e) => {
        e.preventDefault();
        post('/annonces', { forceFormData: true });
    };

    return (
        <AppLayout>
            <Head title="Déposer une annonce" />

            <div className="max-w-2xl mx-auto">
                <h1 className="text-xl font-bold mb-6">Déposer une annonce</h1>

                <form onSubmit={submit} className="space-y-4 bg-white p-6 rounded-lg border border-gray-200">
                    <div>
                        <label className="block text-sm font-medium mb-1">Titre</label>
                        <input
                            value={data.name}
                            onChange={(e) => setData('name', e.target.value)}
                            className="w-full rounded-lg border-gray-300 focus:border-orange-500 focus:ring-orange-500"
                        />
                        {errors.name && <p className="text-red-600 text-xs mt-1">{errors.name}</p>}
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium mb-1">Catégorie</label>
                            <select
                                value={data.category_id}
                                onChange={(e) => setData('category_id', e.target.value)}
                                className="w-full rounded-lg border-gray-300 focus:border-orange-500 focus:ring-orange-500"
                            >
                                <option value="">Choisir…</option>
                                {categories.map((c) => (
                                    <option key={c.id} value={c.id}>
                                        {c.name}
                                    </option>
                                ))}
                            </select>
                            {errors.category_id && <p className="text-red-600 text-xs mt-1">{errors.category_id}</p>}
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">Prix (€)</label>
                            <input
                                type="number"
                                step="0.01"
                                min="0"
                                value={data.price}
                                onChange={(e) => setData('price', e.target.value)}
                                className="w-full rounded-lg border-gray-300 focus:border-orange-500 focus:ring-orange-500"
                            />
                            {errors.price && <p className="text-red-600 text-xs mt-1">{errors.price}</p>}
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1">Résumé court</label>
                        <input
                            value={data.short_description}
                            onChange={(e) => setData('short_description', e.target.value)}
                            className="w-full rounded-lg border-gray-300 focus:border-orange-500 focus:ring-orange-500"
                        />
                        {errors.short_description && (
                            <p className="text-red-600 text-xs mt-1">{errors.short_description}</p>
                        )}
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1">Description</label>
                        <textarea
                            rows={6}
                            value={data.description}
                            onChange={(e) => setData('description', e.target.value)}
                            className="w-full rounded-lg border-gray-300 focus:border-orange-500 focus:ring-orange-500"
                        />
                        {errors.description && <p className="text-red-600 text-xs mt-1">{errors.description}</p>}
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1">Photos (jusqu'à 8)</label>
                        <input
                            type="file"
                            multiple
                            accept="image/*"
                            onChange={(e) => setData('images', Array.from(e.target.files))}
                            className="w-full text-sm"
                        />
                        {errors['images.0'] && <p className="text-red-600 text-xs mt-1">{errors['images.0']}</p>}
                        {data.images.length > 0 && (
                            <p className="text-xs text-gray-500 mt-1">{data.images.length} fichier(s) sélectionné(s)</p>
                        )}
                    </div>

                    <div className="flex items-center gap-3 pt-2">
                        <button
                            disabled={processing}
                            className="px-5 py-2.5 rounded-lg bg-orange-600 text-white font-medium hover:bg-orange-700 disabled:opacity-50"
                        >
                            Publier l'annonce
                        </button>
                        <Link href="/mes-annonces" className="text-sm text-gray-500 hover:underline">
                            Annuler
                        </Link>
                    </div>
                </form>
            </div>
        </AppLayout>
    );
}
