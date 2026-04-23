"use client";

import { useAuth } from "@/context/AuthContext";
import { useRouter, usePathname } from "next/navigation";
import { useEffect } from "react";
import Link from "next/link";
import { signOut } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { mockSignOut, isMockAuthEnabled } from "@/lib/mockAuth";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
    const { user, loading } = useAuth();
    const router = useRouter();
    const pathname = usePathname();
    const isLoginPage = pathname === "/admin/login";

    useEffect(() => {
        if (!loading && !user && !isLoginPage) {
            router.replace("/admin/login");
        }
        if (!loading && user && isLoginPage) {
            router.replace("/admin");
        }
    }, [user, loading, router, isLoginPage]);

    const handleLogout = async () => {
        if (isMockAuthEnabled()) {
            await mockSignOut();
        } else {
            await signOut(auth);
        }
        router.replace("/admin/login");
    };

    if (isLoginPage) return <>{children}</>;

    if (loading) {
        return (
            <div className="flex items-center justify-center h-screen bg-slate-50">
                <div className="animate-spin rounded-full h-10 w-10 border-4 border-violet-200 border-t-violet-600" />
            </div>
        );
    }

    if (!user) return null;

    return (
        <div className="min-h-screen flex flex-col bg-slate-50">
            <header className="bg-white border-b border-slate-100 shadow-sm px-4 md:px-6 py-3.5 flex items-center justify-between sticky top-0 z-40">
                <div className="flex items-center gap-3">
                    <Link href="/admin" className="flex items-center gap-2.5">
                        <div className="w-8 h-8 bg-violet-600 rounded-xl flex items-center justify-center shadow-lg shadow-violet-500/30">
                            <span className="text-white font-black text-sm">P</span>
                        </div>
                        <div className="flex flex-col leading-tight">
                            <span className="font-black text-slate-900 text-sm tracking-tight">ProdutoFácil</span>
                            <span className="text-violet-500 font-bold text-xs uppercase tracking-widest leading-none">Admin</span>
                        </div>
                    </Link>
                    <div className="hidden sm:flex items-center gap-1 ml-4 pl-4 border-l border-slate-100">
                        <Link
                            href="/admin"
                            className={`px-3 py-1.5 rounded-lg text-sm font-semibold transition-colors ${pathname === "/admin"
                                ? "bg-violet-50 text-violet-700"
                                : "text-slate-500 hover:text-slate-800 hover:bg-slate-50"
                                }`}
                        >
                            Produtos
                        </Link>
                        <Link
                            href="/"
                            target="_blank"
                            className="px-3 py-1.5 rounded-lg text-sm font-semibold text-slate-500 hover:text-slate-800 hover:bg-slate-50 transition-colors flex items-center gap-1"
                        >
                            Ver loja
                            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                        </Link>
                    </div>
                </div>

                <div className="flex items-center gap-2 md:gap-3">
                    <span className="hidden sm:block text-xs font-semibold text-slate-500 bg-slate-100 px-3 py-1.5 rounded-full truncate max-w-40">
                        {user.email} {isMockAuthEnabled() && <span className="text-amber-600 font-bold">(teste)</span>}
                    </span>
                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-1.5 text-sm font-semibold text-slate-600 hover:text-red-600 bg-slate-100 hover:bg-red-50 px-3 py-1.5 rounded-lg transition-all"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>
                        <span className="hidden sm:inline">Sair</span>
                    </button>
                </div>
            </header>
            <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-8">{children}</main>
        </div>
    );
}

