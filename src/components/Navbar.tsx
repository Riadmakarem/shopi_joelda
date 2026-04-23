"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <nav className="bg-white border-b border-slate-100 shadow-sm sticky top-0 z-50">
            <div className="max-w-6xl mx-auto px-4 py-3.5 flex items-center justify-between gap-4">
                <Link href="/" className="flex items-center gap-2.5">
                    <span className="w-8 h-8 bg-violet-600 rounded-xl flex items-center justify-center text-white font-black text-sm shadow-lg shadow-violet-500/30">P</span>
                    <span className="text-xl font-black tracking-tight text-slate-900">Produto<span className="text-violet-600">Fácil</span></span>
                </Link>
                <div className="hidden md:flex gap-6 items-center text-sm font-semibold text-slate-600">
                    <Link href="/" className="hover:text-violet-600 transition-colors">Início</Link>
                    <Link href="/produtos" className="hover:text-violet-600 transition-colors px-4 py-2 rounded-lg hover:bg-violet-50">Produtos</Link>
                </div>
                <button
                    className="md:hidden p-2 rounded-lg bg-slate-100 text-slate-600 hover:bg-violet-50 hover:text-violet-600 transition-colors"
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Menu"
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                        {menuOpen ? (
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                        ) : (
                            <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                        )}
                    </svg>
                </button>
            </div>
            {menuOpen && (
                <div className="md:hidden border-t border-slate-100 bg-white px-4 py-4 flex flex-col gap-1 text-sm font-semibold text-slate-700">
                    <Link href="/" onClick={() => setMenuOpen(false)} className="hover:text-violet-600 hover:bg-violet-50 px-3 py-2.5 rounded-lg transition-colors">Início</Link>
                    <Link href="/produtos" onClick={() => setMenuOpen(false)} className="hover:text-violet-600 hover:bg-violet-50 px-3 py-2.5 rounded-lg transition-colors">Produtos</Link>
                </div>
            )}
        </nav>
    );
}
