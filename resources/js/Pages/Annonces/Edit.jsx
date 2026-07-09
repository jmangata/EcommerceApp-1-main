import { Head, useForm, Link } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';

export default function Edit({ annonce, categories, statuses }) {
    const { data, setData, post, processing, errors } = useForm({
        _method: 'put',
        name: annonce.name || '',
        category_id: annonce.category_id || '',
        price: annonce.price || '',
        short_description: annonce.short_description || '',
        description: annonce.description || '',
        status: annonce.status || 'active',
        images: [],
        deleted_images: [],
    });

    const toggleDelete = (id) => {
        setData(
            'deleted_images',
            data.deleted_images.includes(id)
                ? data.deleted_images.filter((x) => x !== id)
                : [...data.deleted_images, id],
        );
    };

    const submit = (e) => {
        e.preventDefault();
        post(`/annonces/${annonce.slug}`, { forceFormData: true });
    };

    return (
        <AppLayout>
            <Head title="Modifier l'annonce" />

            <div className="max-w-2xl mx-auto">
                <h1 className="text-xl font-bold mb-6">Modifier l'annonce</h1>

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

                    <div className="grid grid-cols-3 gap-4">
                        <div>
                            <label className="block text-sm font-medium mb-1">Catégorie</label>
                            <select
                                value={data.category_id}
                                onChange={(e) => setData('category_id', e.target.value)}
                                className="w-full rounded-lg border-gray-300 focus:border-orange-500 focus:ring-orange-500"
                            >
                                {categories.map((c) => (
                                    <option key={c.id} value={c.id}>
                                        {c.name}
                                    </option>
                                ))}
                            </select>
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
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">Statut</label>
                            <select
                                value={data.status}
                                onChange={(e) => setData('status', e.target.value)}
                                className="w-full rounded-lg border-gray-300 focus:border-orange-500 focus:ring-orange-500"
                            >
                                {Object.entries(statuses).map(([value, label]) => (
                                    <option key={value} value={value}>
                                        {label}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1">Résumé court</label>
                        <input
                            value={data.short_description}
                            onChange={(e) => setData('short_description', e.target.value)}
                            className="w-full rounded-lg border-gray-300 focus:border-orange-500 focus:ring-orange-500"
                        />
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

                    {annonce.images.length > 0 && (
                        <div>
                            <label className="block text-sm font-medium mb-1">Photos actuelles</label>
                            <div className="flex flex-wrap gap-2">
                                {annonce.images.map((img) => (
                                    <div key={img.id} className="relative">
                                        <img
                                            src={img.url}
                                            alt=""
                                            className={`w-20 h-20 object-cover rounded ${
                                                data.deleted_images.includes(img.id) ? 'opacity-30' : ''
                                            }`}
                                        />
                                        <button
                                            type="button"
                                            onClick={() => toggleDelete(img.id)}
                                            className="absolute -top-2 -right-2 bg-red-600 text-white rounded-full w-5 h-5 text-xs"
                                            title="Supprimer"
                                        >
                                            ×
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    <div>
                        <label className="block text-sm font-medium mb-1">Ajouter des photos</label>
                        <input
                            type="file"
                            multiple
                            accept="image/*"
                            onChange={(e) => setData('images', Array.from(e.target.files))}
                            className="w-full text-sm"
                        />
                    </div>

                    <div className="flex items-center gap-3 pt-2">
                        <button
                            disabled={processing}
                            className="px-5 py-2.5 rounded-lg bg-orange-600 text-white font-medium hover:bg-orange-700 disabled:opacity-50"
                        >
                            Enregistrer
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
