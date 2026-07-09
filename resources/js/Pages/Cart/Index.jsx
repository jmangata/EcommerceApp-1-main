import { Head, Link, router } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';

export default function Index({ items, summary }) {
    const updateQty = (id, quantity) => {
        router.patch(`/cart/update/${id}`, { quantity }, { preserveScroll: true });
    };

    const remove = (id) => {
        router.delete(`/cart/remove/${id}`, { preserveScroll: true });
    };

    return (
        <AppLayout>
            <Head title="Mon panier" />
            <h1 className="text-xl font-bold mb-6">Mon panier</h1>

            {items.length === 0 ? (
                <div className="bg-white p-8 rounded-lg border border-gray-200 text-center">
                    <p className="text-gray-500 mb-4">Votre panier est vide.</p>
                    <Link
                        href="/annonces"
                        className="px-4 py-2 rounded-lg bg-orange-600 text-white text-sm font-medium hover:bg-orange-700"
                    >
                        Parcourir les annonces
                    </Link>
                </div>
            ) : (
                <div className="grid md:grid-cols-3 gap-6">
                    <div className="md:col-span-2 space-y-3">
                        {items.map((item) => (
                            <div
                                key={item.id}
                                className="flex items-center gap-4 bg-white p-3 rounded-lg border border-gray-200"
                            >
                                <img src={item.product.cover} alt="" className="w-20 h-20 object-cover rounded" />
                                <div className="flex-1 min-w-0">
                                    <Link
                                        href={`/annonces/${item.product.slug}`}
                                        className="font-medium hover:text-orange-600 truncate block"
                                    >
                                        {item.product.name}
                                    </Link>
                                    <div className="text-sm text-gray-500">{item.line_total}</div>
                                </div>
                                <input
                                    type="number"
                                    min="1"
                                    value={item.quantity}
                                    onChange={(e) => updateQty(item.id, e.target.value)}
                                    className="w-16 rounded border-gray-300 text-sm"
                                />
                                <button
                                    onClick={() => remove(item.id)}
                                    className="text-red-600 text-sm hover:underline"
                                >
                                    Retirer
                                </button>
                            </div>
                        ))}
                    </div>

                    <div className="bg-white p-6 rounded-lg border border-gray-200 h-fit space-y-2">
                        <h2 className="font-semibold mb-2">Récapitulatif</h2>
                        <Row label="Sous-total" value={summary.subtotal} />
                        <Row label="TVA" value={summary.tax} />
                        <Row label="Livraison" value={summary.shipping} />
                        <div className="border-t pt-2 flex justify-between font-bold">
                            <span>Total</span>
                            <span>{summary.total}</span>
                        </div>
                        <Link
                            href="/checkout"
                            className="mt-3 block text-center w-full py-2.5 rounded-lg bg-orange-600 text-white font-medium hover:bg-orange-700"
                        >
                            Passer commande
                        </Link>
                    </div>
                </div>
            )}
        </AppLayout>
    );
}

function Row({ label, value }) {
    return (
        <div className="flex justify-between text-sm text-gray-600">
            <span>{label}</span>
            <span>{value}</span>
        </div>
    );
}
