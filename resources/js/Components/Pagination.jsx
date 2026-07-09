import { Link } from '@inertiajs/react';

export default function Pagination({ links }) {
    if (!links || links.length <= 3) {
        return null;
    }

    return (
        <div className="flex flex-wrap gap-1 justify-center mt-8">
            {links.map((link, i) => (
                <Link
                    key={i}
                    href={link.url || '#'}
                    className={`px-3 py-1.5 rounded text-sm border ${
                        link.active
                            ? 'bg-orange-600 text-white border-orange-600'
                            : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50'
                    } ${!link.url ? 'opacity-40 pointer-events-none' : ''}`}
                    dangerouslySetInnerHTML={{ __html: link.label }}
                />
            ))}
        </div>
    );
}
