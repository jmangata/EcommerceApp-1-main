import { Head, Link, useForm } from '@inertiajs/react';
import GuestLayout from '@/Layouts/GuestLayout';
import InputError from '@/Components/InputError';

export default function Login({ canResetPassword, status }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const submit = (e) => {
        e.preventDefault();
        post('/login', { onFinish: () => reset('password') });
    };

    return (
        <GuestLayout>
            <Head title="Connexion" />
            <h1 className="text-lg font-bold mb-4">Connexion</h1>

            {status && <div className="mb-4 text-sm text-green-600">{status}</div>}

            <form onSubmit={submit} className="space-y-4">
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
                        autoComplete="current-password"
                    />
                    <InputError message={errors.password} />
                </div>

                <label className="flex items-center gap-2 text-sm">
                    <input
                        type="checkbox"
                        checked={data.remember}
                        onChange={(e) => setData('remember', e.target.checked)}
                        className="rounded border-gray-300 text-orange-600 focus:ring-orange-500"
                    />
                    Se souvenir de moi
                </label>

                <button
                    disabled={processing}
                    className="w-full py-2.5 rounded-lg bg-orange-600 text-white font-medium hover:bg-orange-700 disabled:opacity-50"
                >
                    Se connecter
                </button>

                <div className="flex justify-between text-sm">
                    {canResetPassword && (
                        <Link href="/forgot-password" className="text-gray-500 hover:underline">
                            Mot de passe oublié ?
                        </Link>
                    )}
                    <Link href="/register" className="text-orange-600 hover:underline">
                        Créer un compte
                    </Link>
                </div>
            </form>
        </GuestLayout>
    );
}
