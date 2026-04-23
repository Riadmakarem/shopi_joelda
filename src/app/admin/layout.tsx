"use client";

import { useAuth } from "@/context/AuthContext";
import { useRouter, usePathname } from "next/navigation";
import { useEffect } from "react";
import Link from "next/link";
import { signOut } from "firebase/auth";
import { auth } from "@/lib/firebase";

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

    if (isLoginPage) return <>{children}</>;

    if (loading) {
        return (
            <div className="flex items-center justify-center h-screen">
                <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600" />
            </div>
        );
    }

    if (!user) return null;

    return (
        <div className="min-h-screen flex flex-col bg-gray-100">
            <header className="bg-white shadow-sm px-6 py-3 flex items-center justify-between">
                <Link href="/admin" className="text-lg font-bold text-blue-600">
                    ProdutoFácil <span className="text-gray-400 font-normal text-sm">Admin</span>
                </Link>
                <div className="flex items-center gap-4 text-sm">
                    <span className="text-gray-500 hidden sm:block">{user.email}</span>
                    <button
                        onClick={() => signOut(auth)}
                        className="text-red-500 hover:text-red-600 font-medium"
                    >
                        Sair
                    </button>
                </div>
            </header>
            <main className="flex-1 max-w-5xl w-full mx-auto px-4 py-8">{children}</main>
        </div>
    );
}
