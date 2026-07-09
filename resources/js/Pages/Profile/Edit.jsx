import { Head, useForm, router } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';
import InputError from '@/Components/InputError';

export default function Edit({ user, status }) {
    const profile = useForm({ name: user.name, email: user.email });
    const password = useForm({ current_password: '', password: '', password_confirmation: '' });
    const del = useForm({ password: '' });

    const updateProfile = (e) => {
        e.preventDefault();
        profile.patch('/profile', { preserveScroll: true });
    };

    const updatePassword = (e) => {
        e.preventDefault();
        password.put('/password', {
            preserveScroll: true,
            onSuccess: () => password.reset(),
        });
    };

    const deleteAccount = (e) => {
        e.preventDefault();
        if (confirm('Supprimer définitivement votre compte ?')) {
            del.delete('/profile', { preserveScroll: true });
        }
    };

    return (
        <AppLayout>
            <Head title="Mon profil" />

            <div className="max-w-2xl mx-auto space-y-6">
                <h1 className="text-xl font-bold">Mon profil</h1>

                {status === 'profile-updated' && (
                    <div className="text-sm text-green-600">Profil mis à jour.</div>
                )}

                <section className="bg-white p-6 rounded-lg border border-gray-200">
                    <h2 className="font-semibold mb-4">Informations personnelles</h2>
                    <form onSubmit={updateProfile} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium mb-1">Nom</label>
                            <input
                                value={profile.data.name}
                                onChange={(e) => profile.setData('name', e.target.value)}
                                className="w-full rounded-lg border-gray-300 focus:border-orange-500 focus:ring-orange-500"
                            />
                            <InputError message={profile.errors.name} />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">Email</label>
                            <input
                                type="email"
                                value={profile.data.email}
                                onChange={(e) => profile.setData('email', e.target.value)}
                                className="w-full rounded-lg border-gray-300 focus:border-orange-500 focus:ring-orange-500"
                            />
                            <InputError message={profile.errors.email} />
                        </div>
                        <button
                            disabled={profile.processing}
                            className="px-4 py-2 rounded-lg bg-orange-600 text-white font-medium hover:bg-orange-700 disabled:opacity-50"
                        >
                            Enregistrer
                        </button>
                    </form>
                </section>

                <section className="bg-white p-6 rounded-lg border border-gray-200">
                    <h2 className="font-semibold mb-4">Mot de passe</h2>
                    <form onSubmit={updatePassword} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium mb-1">Mot de passe actuel</label>
                            <input
                                type="password"
                                value={password.data.current_password}
                                onChange={(e) => password.setData('current_password', e.target.value)}
                                className="w-full rounded-lg border-gray-300 focus:border-orange-500 focus:ring-orange-500"
                            />
                            <InputError message={password.errors.current_password} />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">Nouveau mot de passe</label>
                            <input
                                type="password"
                                value={password.data.password}
                                onChange={(e) => password.setData('password', e.target.value)}
                                className="w-full rounded-lg border-gray-300 focus:border-orange-500 focus:ring-orange-500"
                            />
                            <InputError message={password.errors.password} />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">Confirmer</label>
                            <input
                                type="password"
                                value={password.data.password_confirmation}
                                onChange={(e) => password.setData('password_confirmation', e.target.value)}
                                className="w-full rounded-lg border-gray-300 focus:border-orange-500 focus:ring-orange-500"
                            />
                        </div>
                        <button
                            disabled={password.processing}
                            className="px-4 py-2 rounded-lg bg-orange-600 text-white font-medium hover:bg-orange-700 disabled:opacity-50"
                        >
                            Mettre à jour
                        </button>
                    </form>
                </section>

                <section className="bg-white p-6 rounded-lg border border-red-200">
                    <h2 className="font-semibold mb-2 text-red-700">Supprimer le compte</h2>
                    <p className="text-sm text-gray-500 mb-4">
                        Cette action est irréversible et supprimera aussi vos annonces.
                    </p>
                    <form onSubmit={deleteAccount} className="flex items-end gap-3">
                        <div className="flex-1">
                            <label className="block text-sm font-medium mb-1">Mot de passe</label>
                            <input
                                type="password"
                                value={del.data.password}
                                onChange={(e) => del.setData('password', e.target.value)}
                                className="w-full rounded-lg border-gray-300 focus:border-red-500 focus:ring-red-500"
                            />
                            <InputError message={del.errors.password} />
                        </div>
                        <button className="px-4 py-2 rounded-lg bg-red-600 text-white font-medium hover:bg-red-700">
                            Supprimer
                        </button>
                    </form>
                </section>
            </div>
        </AppLayout>
    );
}
