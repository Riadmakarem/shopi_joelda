"use client";

import { useEffect, useState } from "react";
import { getProducts } from "@/lib/products";
import { Product } from "@/types/product";
import ProductCard from "@/components/ProductCard";

const CATEGORIES = ["Todos", "Roupas", "Eletrônicos", "Casa", "Alimentos", "Outros"];

export default function ProdutosPage() {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("Todos");

    useEffect(() => {
        getProducts().then((data) => {
            setProducts(data);
            setLoading(false);
        });
    }, []);

    const filtered = products.filter((p) => {
        const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
        const matchCat = category === "Todos" || p.category === category;
        return matchSearch && matchCat;
    });

    return (
        <div>
            {/* Page header */}
            <div className="mb-8">
                <h1 className="text-2xl font-black text-slate-900 mb-1">Produtos</h1>
                <p className="text-slate-500 text-sm">
                    {loading ? "Carregando..." : `${products.length} produto${products.length !== 1 ? "s" : ""} disponível${products.length !== 1 ? "is" : ""}`}
                </p>
            </div>

            {/* Search + filters */}
            <div className="mb-6 flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                    <svg className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                    <input
                        type="text"
                        placeholder="Buscar produtos..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full bg-white border border-slate-200 rounded-xl px-4 py-2.5 pl-10 text-sm outline-none focus:border-violet-400 focus:ring-4 focus:ring-violet-100 transition-all shadow-sm placeholder:text-slate-400"
                    />
                </div>
            </div>

            <div className="flex gap-2 flex-wrap mb-8">
                {CATEGORIES.map((cat) => (
                    <button
                        key={cat}
                        onClick={() => setCategory(cat)}
                        className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${category === cat
                                ? "bg-violet-600 text-white shadow-md shadow-violet-500/20"
                                : "bg-white text-slate-600 border border-slate-200 hover:border-violet-300 hover:text-violet-600 shadow-sm"
                            }`}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            {loading ? (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
                    {Array.from({ length: 8 }).map((_, i) => (
                        <div key={i} className="bg-slate-200 animate-pulse rounded-2xl h-64" />
                    ))}
                </div>
            ) : filtered.length === 0 ? (
                <div className="text-center py-20 text-slate-400">
                    <p className="text-4xl mb-3">🔍</p>
                    <p className="font-medium">Nenhum produto encontrado.</p>
                </div>
            ) : (
                <>
                    <p className="text-xs text-slate-400 mb-4 font-medium">{filtered.length} resultado{filtered.length !== 1 ? "s" : ""}</p>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
                        {filtered.map((p) => (
                            <ProductCard key={p.id} product={p} />
                        ))}
                    </div>
                </>
            )}
        </div>
    );
}
