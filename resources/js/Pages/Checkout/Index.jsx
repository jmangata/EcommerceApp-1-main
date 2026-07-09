import { Head, useForm } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';
import InputError from '@/Components/InputError';

export default function Index({ user, summary }) {
    const { data, setData, post, processing, errors } = useForm({
        shipping_name: user.name || '',
        shipping_email: user.email || '',
        shipping_phone: '',
        shipping_address: '',
        shipping_postal_code: '',
        shipping_city: '',
    });

    const submit = (e) => {
        e.preventDefault();
        post('/checkout');
    };

    const field = (name, label, type = 'text') => (
        <div>
            <label className="block text-sm font-medium mb-1">{label}</label>
            <input
                type={type}
                value={data[name]}
                onChange={(e) => setData(name, e.target.value)}
                className="w-full rounded-lg border-gray-300 focus:border-orange-500 focus:ring-orange-500"
            />
            <InputError message={errors[name]} />
        </div>
    );

    return (
        <AppLayout>
            <Head title="Commande" />
            <h1 className="text-xl font-bold mb-6">Finaliser la commande</h1>

            <div className="grid md:grid-cols-3 gap-6">
                <form onSubmit={submit} className="md:col-span-2 bg-white p-6 rounded-lg border border-gray-200 space-y-4">
                    <h2 className="font-semibold">Coordonnées de livraison</h2>
                    {field('shipping_name', 'Nom complet')}
                    <div className="grid grid-cols-2 gap-4">
                        {field('shipping_email', 'Email', 'email')}
                        {field('shipping_phone', 'Téléphone')}
                    </div>
                    {field('shipping_address', 'Adresse')}
                    <div className="grid grid-cols-2 gap-4">
                        {field('shipping_postal_code', 'Code postal')}
                        {field('shipping_city', 'Ville')}
                    </div>
                    <button
                        disabled={processing}
                        className="px-5 py-2.5 rounded-lg bg-orange-600 text-white font-medium hover:bg-orange-700 disabled:opacity-50"
                    >
                        Payer
                    </button>
                </form>

                <div className="bg-white p-6 rounded-lg border border-gray-200 h-fit space-y-2">
                    <h2 className="font-semibold mb-2">Récapitulatif</h2>
                    <Row label="Sous-total" value={summary.subtotal} />
                    <Row label="TVA" value={summary.tax} />
                    <Row label="Livraison" value={summary.shipping} />
                    <div className="border-t pt-2 flex justify-between font-bold">
                        <span>Total</span>
                        <span>{summary.total}</span>
                    </div>
                </div>
            </div>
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
