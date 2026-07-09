import { Head, useForm } from '@inertiajs/react';
import GuestLayout from '@/Layouts/GuestLayout';
import InputError from '@/Components/InputError';

export default function ConfirmPassword() {
    const { data, setData, post, processing, errors, reset } = useForm({ password: '' });

    const submit = (e) => {
        e.preventDefault();
        post('/confirm-password', { onFinish: () => reset('password') });
    };

    return (
        <GuestLayout>
            <Head title="Confirmer le mot de passe" />
            <p className="text-sm text-gray-600 mb-4">
                Zone sécurisée. Merci de confirmer votre mot de passe avant de continuer.
            </p>
            <form onSubmit={submit} className="space-y-4">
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
                <button
                    disabled={processing}
                    className="w-full py-2.5 rounded-lg bg-orange-600 text-white font-medium hover:bg-orange-700 disabled:opacity-50"
                >
                    Confirmer
                </button>
            </form>
        </GuestLayout>
    );
}
