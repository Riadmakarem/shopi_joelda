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
            <div className="mb-6 flex flex-col sm:flex-row gap-4">
                <input
                    type="text"
                    placeholder="Buscar produtos..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="border border-gray-200 rounded-lg px-4 py-2 text-sm flex-1 outline-none focus:border-blue-400"
                />
            </div>

            <div className="flex gap-2 flex-wrap mb-6">
                {CATEGORIES.map((cat) => (
                    <button
                        key={cat}
                        onClick={() => setCategory(cat)}
                        className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-colors ${category === cat
                                ? "bg-blue-600 text-white border-blue-600"
                                : "bg-white text-gray-600 border-gray-200 hover:border-blue-400"
                            }`}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            {loading ? (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {Array.from({ length: 8 }).map((_, i) => (
                        <div key={i} className="bg-gray-200 animate-pulse rounded-xl h-64" />
                    ))}
                </div>
            ) : filtered.length === 0 ? (
                <p className="text-gray-400 text-center py-16">Nenhum produto encontrado.</p>
            ) : (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {filtered.map((p) => (
                        <ProductCard key={p.id} product={p} />
                    ))}
                </div>
            )}
        </div>
    );
}
