import { Head, useForm, Link } from '@inertiajs/react';
import GuestLayout from '@/Layouts/GuestLayout';

export default function VerifyEmail({ status }) {
    const { post, processing } = useForm({});

    const submit = (e) => {
        e.preventDefault();
        post('/email/verification-notification');
    };

    return (
        <GuestLayout>
            <Head title="Vérification de l'email" />
            <p className="text-sm text-gray-600 mb-4">
                Merci de votre inscription ! Vérifiez votre email en cliquant sur le lien que nous venons de vous
                envoyer.
            </p>

            {status === 'verification-link-sent' && (
                <div className="mb-4 text-sm text-green-600">
                    Un nouveau lien de vérification a été envoyé.
                </div>
            )}

            <form onSubmit={submit} className="flex items-center justify-between">
                <button
                    disabled={processing}
                    className="px-4 py-2 rounded-lg bg-orange-600 text-white font-medium hover:bg-orange-700 disabled:opacity-50"
                >
                    Renvoyer l'email
                </button>
                <Link href="/logout" method="post" as="button" className="text-sm text-gray-500 hover:underline">
                    Déconnexion
                </Link>
            </form>
        </GuestLayout>
    );
}
