"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <nav className="bg-white shadow-sm sticky top-0 z-50">
            <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
                <Link href="/" className="text-xl font-bold text-blue-600">
                    ProdutoFácil
                </Link>
                <div className="hidden md:flex gap-6 items-center text-sm font-medium text-gray-600">
                    <Link href="/" className="hover:text-blue-600 transition-colors">Início</Link>
                    <Link href="/produtos" className="hover:text-blue-600 transition-colors">Produtos</Link>
                </div>
                <button
                    className="md:hidden p-2 rounded text-gray-600"
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Menu"
                >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        {menuOpen ? (
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        ) : (
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                        )}
                    </svg>
                </button>
            </div>
            {menuOpen && (
                <div className="md:hidden border-t border-gray-100 bg-white px-4 py-3 flex flex-col gap-3 text-sm font-medium text-gray-600">
                    <Link href="/" onClick={() => setMenuOpen(false)}>Início</Link>
                    <Link href="/produtos" onClick={() => setMenuOpen(false)}>Produtos</Link>
                </div>
            )}
        </nav>
    );
}
