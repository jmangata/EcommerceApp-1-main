import { Link } from '@inertiajs/react';

export default function AnnonceCard({ annonce }) {
    return (
        <Link
            href={`/annonces/${annonce.slug}`}
            className="bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-md transition block"
        >
            <div className="aspect-[4/3] bg-gray-100 overflow-hidden">
                <img
                    src={annonce.cover}
                    alt={annonce.name}
                    className="w-full h-full object-cover"
                    loading="lazy"
                />
            </div>
            <div className="p-3">
                <div className="font-semibold text-orange-600">{annonce.formatted_price}</div>
                <div className="text-sm text-gray-800 truncate" title={annonce.name}>
                    {annonce.name}
                </div>
                <div className="text-xs text-gray-400 mt-1 flex justify-between">
                    <span>{annonce.category?.name}</span>
                    <span>{annonce.created_at}</span>
                </div>
            </div>
        </Link>
    );
}
