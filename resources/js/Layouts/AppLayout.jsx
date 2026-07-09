import { Link, usePage, router } from '@inertiajs/react';
import { useEffect, useState } from 'react';

export default function AppLayout({ children }) {
    const { auth, cartCount, flash } = usePage().props;
    const user = auth?.user;
    const [notice, setNotice] = useState(null);

    useEffect(() => {
        if (flash?.success) {
            setNotice({ type: 'success', message: flash.success });
        } else if (flash?.error) {
            setNotice({ type: 'error', message: flash.error });
        }
    }, [flash]);

    const logout = (e) => {
        e.preventDefault();
        router.post('/logout');
    };

    return (
        <div className="min-h-screen bg-gray-50 text-gray-800">
            <header className="bg-white border-b border-gray-200 sticky top-0 z-20">
                <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
                    <Link href="/" className="flex items-center gap-2 font-bold text-orange-600 text-xl">
                        <span className="bg-orange-600 text-white rounded px-2 py-1 text-sm">LBC</span>
                        <span>MVP Annonces</span>
                    </Link>

                    <nav className="flex items-center gap-3 text-sm">
                        <Link href="/annonces" className="px-3 py-2 rounded hover:bg-gray-100">
                            Annonces
                        </Link>

                        {user ? (
                            <>
                                <Link
                                    href="/annonces/deposer"
                                    className="px-3 py-2 rounded bg-orange-600 text-white font-medium hover:bg-orange-700"
                                >
                                    + Déposer une annonce
                                </Link>
                                <Link href="/mes-annonces" className="px-3 py-2 rounded hover:bg-gray-100">
                                    Mes annonces
                                </Link>
                                <Link href="/cart" className="px-3 py-2 rounded hover:bg-gray-100">
                                    Panier{cartCount ? ` (${cartCount})` : ''}
                                </Link>
                                {user.is_admin && (
                                    <a href="/admin" className="px-3 py-2 rounded hover:bg-gray-100 text-purple-700">
                                        Admin
                                    </a>
                                )}
                                <Link href="/profile" className="px-3 py-2 rounded hover:bg-gray-100">
                                    {user.name}
                                </Link>
                                <button onClick={logout} className="px-3 py-2 rounded hover:bg-gray-100 text-gray-500">
                                    Déconnexion
                                </button>
                            </>
                        ) : (
                            <>
                                <Link href="/login" className="px-3 py-2 rounded hover:bg-gray-100">
                                    Connexion
                                </Link>
                                <Link
                                    href="/register"
                                    className="px-3 py-2 rounded bg-orange-600 text-white font-medium hover:bg-orange-700"
                                >
                                    Inscription
                                </Link>
                            </>
                        )}
                    </nav>
                </div>
            </header>

            {notice && (
                <div
                    className={`max-w-6xl mx-auto mt-4 px-4 py-3 rounded text-sm ${
                        notice.type === 'success'
                            ? 'bg-green-100 text-green-800'
                            : 'bg-red-100 text-red-800'
                    }`}
                >
                    {notice.message}
                </div>
            )}

            <main className="max-w-6xl mx-auto px-4 py-8">{children}</main>

            <footer className="border-t border-gray-200 mt-12 py-6 text-center text-xs text-gray-400">
                MVP Clone LeBonCoin — Projet CDA
            </footer>
        </div>
    );
}
