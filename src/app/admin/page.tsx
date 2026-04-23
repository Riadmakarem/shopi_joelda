"use client";

import { useEffect, useState } from "react";
import { getProducts, deleteProduct } from "@/lib/products";
import { Product } from "@/types/product";
import Link from "next/link";

export default function AdminPage() {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [deleting, setDeleting] = useState<string | null>(null);

    async function load() {
        const data = await getProducts();
        setProducts(data);
        setLoading(false);
    }

    useEffect(() => {
        load();
    }, []);

    async function handleDelete(id: string) {
        if (!confirm("Deseja excluir este produto?")) return;
        setDeleting(id);
        await deleteProduct(id);
        await load();
        setDeleting(null);
    }

    const statsActive = products.filter((p) => p.status === "active").length;
    const statsOut = products.filter((p) => p.status === "out_of_stock").length;
    const statsFeatured = products.filter((p) => p.featured).length;

    const stats = [
        { label: "Total de produtos", value: products.length, icon: "📦", color: "bg-violet-50 text-violet-700 border-violet-100" },
        { label: "Ativos", value: statsActive, icon: "✅", color: "bg-emerald-50 text-emerald-700 border-emerald-100" },
        { label: "Esgotados", value: statsOut, icon: "⚠️", color: "bg-red-50 text-red-700 border-red-100" },
        { label: "Em destaque", value: statsFeatured, icon: "⭐", color: "bg-amber-50 text-amber-700 border-amber-100" },
    ];

    return (
        <div>
            {/* Page title + action */}
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-2xl font-black text-slate-900 tracking-tight">Produtos</h1>
                    <p className="text-slate-500 text-sm mt-0.5">Gerencie o catálogo da sua loja</p>
                </div>
                <Link
                    href="/admin/produtos/novo"
                    className="flex items-center gap-2 bg-violet-600 hover:bg-violet-700 text-white text-sm font-bold px-5 py-2.5 rounded-xl transition-all shadow-lg shadow-violet-500/20 hover:-translate-y-0.5 active:scale-95"
                >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" /></svg>
                    Novo Produto
                </Link>
            </div>

            {/* Stats */}
            {!loading && (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
                    {stats.map((s) => (
                        <div key={s.label} className={`bg-white rounded-2xl border p-4 ${s.color} flex flex-col gap-1`}>
                            <span className="text-xl">{s.icon}</span>
                            <span className="text-2xl font-black">{s.value}</span>
                            <span className="text-xs font-semibold opacity-70">{s.label}</span>
                        </div>
                    ))}
                </div>
            )}

            {loading ? (
                <div className="space-y-3">
                    {Array.from({ length: 4 }).map((_, i) => (
                        <div key={i} className="bg-slate-200 animate-pulse rounded-2xl h-16" />
                    ))}
                </div>
            ) : products.length === 0 ? (
                <div className="text-center py-24 text-slate-400 bg-white rounded-2xl shadow-sm border border-slate-100">
                    <p className="text-5xl mb-5">🚀</p>
                    <p className="text-base font-semibold mb-2 text-slate-600">Seu catálogo está vazio</p>
                    <p className="text-sm mb-6">Adicione seu primeiro produto para começar a vender.</p>
                    <Link
                        href="/admin/produtos/novo"
                        className="inline-flex items-center gap-2 bg-violet-600 text-white font-bold px-5 py-2.5 rounded-xl text-sm hover:bg-violet-700 transition-colors"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" /></svg>
                        Criar primeiro produto
                    </Link>
                </div>
            ) : (
                <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                            <thead>
                                <tr className="bg-slate-50 border-b border-slate-100 text-left">
                                    <th className="px-5 py-3.5 text-xs font-bold text-slate-500 uppercase tracking-wider">Produto</th>
                                    <th className="px-5 py-3.5 text-xs font-bold text-slate-500 uppercase tracking-wider hidden sm:table-cell">Categoria</th>
                                    <th className="px-5 py-3.5 text-xs font-bold text-slate-500 uppercase tracking-wider">Preço</th>
                                    <th className="px-5 py-3.5 text-xs font-bold text-slate-500 uppercase tracking-wider hidden md:table-cell">Status</th>
                                    <th className="px-5 py-3.5 text-xs font-bold text-slate-500 uppercase tracking-wider hidden md:table-cell">Destaque</th>
                                    <th className="px-5 py-3.5 text-xs font-bold text-slate-500 uppercase tracking-wider">Ações</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-50">
                                {products.map((p) => (
                                    <tr key={p.id} className="hover:bg-slate-50/60 transition-colors">
                                        <td className="px-5 py-4 font-semibold text-slate-800 max-w-[160px] md:max-w-xs truncate">{p.name}</td>
                                        <td className="px-5 py-4 text-slate-500 hidden sm:table-cell text-sm">{p.category}</td>
                                        <td className="px-5 py-4 text-violet-700 font-bold">
                                            {p.price.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}
                                        </td>
                                        <td className="px-5 py-4 hidden md:table-cell">
                                            <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${p.status === "active"
                                                ? "bg-emerald-100 text-emerald-700"
                                                : "bg-red-100 text-red-600"
                                                }`}>
                                                <span className={`w-1.5 h-1.5 rounded-full ${p.status === "active" ? "bg-emerald-500" : "bg-red-500"}`}></span>
                                                {p.status === "active" ? "Ativo" : "Esgotado"}
                                            </span>
                                        </td>
                                        <td className="px-5 py-4 hidden md:table-cell">
                                            {p.featured ? (
                                                <span className="text-amber-600 bg-amber-50 px-2.5 py-1 rounded-full text-xs font-semibold border border-amber-100">⭐ Sim</span>
                                            ) : (
                                                <span className="text-slate-400 text-xs">—</span>
                                            )}
                                        </td>
                                        <td className="px-5 py-4">
                                            <div className="flex items-center gap-1">
                                                <Link
                                                    href={`/admin/produtos/${p.id}/editar`}
                                                    className="flex items-center gap-1 text-violet-600 hover:text-violet-800 hover:bg-violet-50 font-semibold text-xs px-2.5 py-1.5 rounded-lg transition-colors"
                                                >
                                                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
                                                    Editar
                                                </Link>
                                                <button
                                                    onClick={() => handleDelete(p.id!)}
                                                    disabled={deleting === p.id}
                                                    className="flex items-center gap-1 text-red-500 hover:text-red-700 hover:bg-red-50 font-semibold text-xs px-2.5 py-1.5 rounded-lg transition-colors disabled:opacity-40"
                                                >
                                                    {deleting === p.id ? (
                                                        <svg className="w-3.5 h-3.5 animate-spin" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" /></svg>
                                                    ) : (
                                                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                                                    )}
                                                    {deleting === p.id ? "..." : "Excluir"}
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
        </div>
    );
}
