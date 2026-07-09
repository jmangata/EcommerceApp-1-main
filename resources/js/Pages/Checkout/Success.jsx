import { Head, Link } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';

export default function Success({ order }) {
    return (
        <AppLayout>
            <Head title="Commande confirmée" />
            <div className="max-w-md mx-auto bg-white p-8 rounded-lg border border-gray-200 text-center">
                <div className="text-4xl mb-2">✅</div>
                <h1 className="text-xl font-bold mb-2">Merci pour votre commande !</h1>
                <p className="text-sm text-gray-500">Commande {order.number}</p>
                <p className="text-lg font-semibold text-orange-600 mt-1">{order.total}</p>
                <Link
                    href="/annonces"
                    className="mt-6 inline-block px-4 py-2 rounded-lg bg-orange-600 text-white text-sm font-medium hover:bg-orange-700"
                >
                    Continuer
                </Link>
            </div>
        </AppLayout>
    );
}
