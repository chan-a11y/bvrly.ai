import Link from 'next/link';

const ghostItems = [
    { label: 'Blog', href: '/blog' },
    { label: 'Contact', href: '/contact' },
];

export function Header() {
    return (
        <header className="fixed top-0 inset-x-0 z-50">
            <div className="mx-auto max-w-6xl px-10 h-16 flex items-center justify-between">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-2 font-bold text-gray-900 text-lg tracking-tight">
                    <span className="size-7 rounded-lg bg-gray-900 flex items-center justify-center">
                        <span className="text-white text-xs font-black">M</span>
                    </span>
                    Mel
                </Link>

                {/* Nav */}
                <nav className="flex items-center gap-1">
                    {ghostItems.map(({ label, href }) => (
                        <Link
                            key={href}
                            href={href}
                            className="px-4 py-2 text-sm font-medium text-gray-500 hover:text-gray-900 rounded-lg hover:bg-gray-100 transition-colors"
                        >
                            {label}
                        </Link>
                    ))}
                    <Link
                        href="#"
                        className="ml-2 px-4 py-2 text-sm font-semibold text-white bg-gray-900 rounded-lg hover:bg-gray-700 transition-colors"
                    >
                        Try Mel
                    </Link>
                </nav>
            </div>
        </header>
    );
}
