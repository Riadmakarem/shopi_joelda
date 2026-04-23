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

    return (
        <div>
            <div className="flex items-center justify-between mb-6">
                <h1 className="text-xl font-bold text-gray-800">Produtos</h1>
                <Link
                    href="/admin/produtos/novo"
                    className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors"
                >
                    + Novo Produto
                </Link>
            </div>

            {loading ? (
                <div className="space-y-3">
                    {Array.from({ length: 4 }).map((_, i) => (
                        <div key={i} className="bg-gray-200 animate-pulse rounded-xl h-16" />
                    ))}
                </div>
            ) : products.length === 0 ? (
                <div className="text-center py-20 text-gray-400">
                    <p className="text-4xl mb-3">📦</p>
                    <p>Nenhum produto cadastrado.</p>
                    <Link href="/admin/produtos/novo" className="text-blue-600 underline mt-2 inline-block">
                        Criar primeiro produto
                    </Link>
                </div>
            ) : (
                <div className="bg-white rounded-xl shadow overflow-hidden">
                    <table className="w-full text-sm">
                        <thead className="bg-gray-50 text-gray-500 text-left">
                            <tr>
                                <th className="px-4 py-3 font-medium">Produto</th>
                                <th className="px-4 py-3 font-medium hidden sm:table-cell">Categoria</th>
                                <th className="px-4 py-3 font-medium">Preço</th>
                                <th className="px-4 py-3 font-medium hidden md:table-cell">Status</th>
                                <th className="px-4 py-3 font-medium hidden md:table-cell">Destaque</th>
                                <th className="px-4 py-3 font-medium">Ações</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {products.map((p) => (
                                <tr key={p.id} className="hover:bg-gray-50">
                                    <td className="px-4 py-3 font-medium text-gray-800 max-w-[180px] truncate">{p.name}</td>
                                    <td className="px-4 py-3 text-gray-500 hidden sm:table-cell">{p.category}</td>
                                    <td className="px-4 py-3 text-blue-600 font-semibold">
                                        {p.price.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}
                                    </td>
                                    <td className="px-4 py-3 hidden md:table-cell">
                                        <span
                                            className={`px-2 py-0.5 rounded-full text-xs font-medium ${p.status === "active"
                                                    ? "bg-green-100 text-green-700"
                                                    : "bg-red-100 text-red-600"
                                                }`}
                                        >
                                            {p.status === "active" ? "Ativo" : "Esgotado"}
                                        </span>
                                    </td>
                                    <td className="px-4 py-3 hidden md:table-cell">
                                        {p.featured ? (
                                            <span className="text-yellow-500 font-medium">⭐ Sim</span>
                                        ) : (
                                            <span className="text-gray-400">Não</span>
                                        )}
                                    </td>
                                    <td className="px-4 py-3">
                                        <div className="flex gap-2">
                                            <Link
                                                href={`/admin/produtos/${p.id}/editar`}
                                                className="text-blue-600 hover:underline"
                                            >
                                                Editar
                                            </Link>
                                            <button
                                                onClick={() => handleDelete(p.id!)}
                                                disabled={deleting === p.id}
                                                className="text-red-500 hover:underline disabled:opacity-50"
                                            >
                                                {deleting === p.id ? "..." : "Excluir"}
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}
