import { Head, Link, useForm } from '@inertiajs/react';
import GuestLayout from '@/Layouts/GuestLayout';
import InputError from '@/Components/InputError';

export default function ForgotPassword({ status }) {
    const { data, setData, post, processing, errors } = useForm({ email: '' });

    const submit = (e) => {
        e.preventDefault();
        post('/forgot-password');
    };

    return (
        <GuestLayout>
            <Head title="Mot de passe oublié" />
            <h1 className="text-lg font-bold mb-2">Mot de passe oublié</h1>
            <p className="text-sm text-gray-500 mb-4">
                Indiquez votre email pour recevoir un lien de réinitialisation.
            </p>

            {status && <div className="mb-4 text-sm text-green-600">{status}</div>}

            <form onSubmit={submit} className="space-y-4">
                <div>
                    <label className="block text-sm font-medium mb-1">Email</label>
                    <input
                        type="email"
                        value={data.email}
                        onChange={(e) => setData('email', e.target.value)}
                        className="w-full rounded-lg border-gray-300 focus:border-orange-500 focus:ring-orange-500"
                    />
                    <InputError message={errors.email} />
                </div>
                <button
                    disabled={processing}
                    className="w-full py-2.5 rounded-lg bg-orange-600 text-white font-medium hover:bg-orange-700 disabled:opacity-50"
                >
                    Envoyer le lien
                </button>
                <p className="text-sm text-center">
                    <Link href="/login" className="text-gray-500 hover:underline">
                        Retour à la connexion
                    </Link>
                </p>
            </form>
        </GuestLayout>
    );
}
