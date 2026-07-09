import { Head, useForm } from '@inertiajs/react';
import GuestLayout from '@/Layouts/GuestLayout';
import InputError from '@/Components/InputError';

export default function ResetPassword({ email, token }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        token,
        email,
        password: '',
        password_confirmation: '',
    });

    const submit = (e) => {
        e.preventDefault();
        post('/reset-password', { onFinish: () => reset('password', 'password_confirmation') });
    };

    return (
        <GuestLayout>
            <Head title="Réinitialiser le mot de passe" />
            <h1 className="text-lg font-bold mb-4">Nouveau mot de passe</h1>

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
                <div>
                    <label className="block text-sm font-medium mb-1">Mot de passe</label>
                    <input
                        type="password"
                        value={data.password}
                        onChange={(e) => setData('password', e.target.value)}
                        className="w-full rounded-lg border-gray-300 focus:border-orange-500 focus:ring-orange-500"
                    />
                    <InputError message={errors.password} />
                </div>
                <div>
                    <label className="block text-sm font-medium mb-1">Confirmer</label>
                    <input
                        type="password"
                        value={data.password_confirmation}
                        onChange={(e) => setData('password_confirmation', e.target.value)}
                        className="w-full rounded-lg border-gray-300 focus:border-orange-500 focus:ring-orange-500"
                    />
                    <InputError message={errors.password_confirmation} />
                </div>
                <button
                    disabled={processing}
                    className="w-full py-2.5 rounded-lg bg-orange-600 text-white font-medium hover:bg-orange-700 disabled:opacity-50"
                >
                    Réinitialiser
                </button>
            </form>
        </GuestLayout>
    );
}
