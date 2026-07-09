import { Link } from '@inertiajs/react';

export default function GuestLayout({ children }) {
    return (
        <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center px-4">
            <Link href="/" className="flex items-center gap-2 font-bold text-orange-600 text-2xl mb-6">
                <span className="bg-orange-600 text-white rounded px-2 py-1 text-base">LBC</span>
                <span>MVP Annonces</span>
            </Link>
            <div className="w-full max-w-md bg-white p-8 rounded-xl border border-gray-200 shadow-sm">
                {children}
            </div>
        </div>
    );
}
