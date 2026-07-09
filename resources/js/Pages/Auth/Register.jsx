import { Head, Link, useForm } from '@inertiajs/react';
import GuestLayout from '@/Layouts/GuestLayout';
import InputError from '@/Components/InputError';

export default function Register() {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
    });

    const submit = (e) => {
        e.preventDefault();
        post('/register', { onFinish: () => reset('password', 'password_confirmation') });
    };

    return (
        <GuestLayout>
            <Head title="Inscription" />
            <h1 className="text-lg font-bold mb-4">Créer un compte</h1>

            <form onSubmit={submit} className="space-y-4">
                <div>
                    <label className="block text-sm font-medium mb-1">Nom</label>
                    <input
                        value={data.name}
                        onChange={(e) => setData('name', e.target.value)}
                        className="w-full rounded-lg border-gray-300 focus:border-orange-500 focus:ring-orange-500"
                        autoComplete="name"
                    />
                    <InputError message={errors.name} />
                </div>

                <div>
                    <label className="block text-sm font-medium mb-1">Email</label>
                    <input
                        type="email"
                        value={data.email}
                        onChange={(e) => setData('email', e.target.value)}
                        className="w-full rounded-lg border-gray-300 focus:border-orange-500 focus:ring-orange-500"
                        autoComplete="username"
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
                        autoComplete="new-password"
                    />
                    <InputError message={errors.password} />
                </div>

                <div>
                    <label className="block text-sm font-medium mb-1">Confirmer le mot de passe</label>
                    <input
                        type="password"
                        value={data.password_confirmation}
                        onChange={(e) => setData('password_confirmation', e.target.value)}
                        className="w-full rounded-lg border-gray-300 focus:border-orange-500 focus:ring-orange-500"
                        autoComplete="new-password"
                    />
                    <InputError message={errors.password_confirmation} />
                </div>

                <button
                    disabled={processing}
                    className="w-full py-2.5 rounded-lg bg-orange-600 text-white font-medium hover:bg-orange-700 disabled:opacity-50"
                >
                    S'inscrire
                </button>

                <p className="text-sm text-center text-gray-500">
                    Déjà un compte ?{' '}
                    <Link href="/login" className="text-orange-600 hover:underline">
                        Se connecter
                    </Link>
                </p>
            </form>
        </GuestLayout>
    );
}
