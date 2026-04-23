"use client";

import { useEffect, useState } from "react";
import { getProducts } from "@/lib/products";
import { Product } from "@/types/product";
import ProductCard from "@/components/ProductCard";
import Navbar from "@/components/Navbar";

const CATEGORIES = ["Todos", "Roupas", "Eletrônicos", "Casa", "Alimentos", "Outros"];

export default function HomePage() {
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

  const featured = products.filter((p) => p.featured && p.status === "active");
  const filtered = products.filter((p) => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
    const matchCat = category === "Todos" || p.category === category;
    return matchSearch && matchCat;
  });

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />
      <main className="max-w-6xl mx-auto px-4 py-8 w-full flex-1">
        {/* Hero */}
        <section className="bg-gradient-to-r from-blue-600 to-blue-400 text-white rounded-2xl p-8 mb-10 text-center">
          <h1 className="text-3xl font-bold mb-2">Bem-vindo ao ProdutoFácil</h1>
          <p className="text-blue-100 mb-6">Encontre os melhores produtos e entre em contato direto com o vendedor</p>
          <div className="max-w-md mx-auto flex gap-2">
            <input
              type="text"
              placeholder="Buscar produtos..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="flex-1 rounded-lg px-4 py-2 text-gray-800 text-sm outline-none"
            />
          </div>
        </section>

        {/* Category filters */}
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

        {/* Featured */}
        {featured.length > 0 && category === "Todos" && !search && (
          <section className="mb-10">
            <h2 className="text-lg font-semibold text-gray-700 mb-4">⭐ Em Destaque</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {featured.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}

        {/* All products */}
        <section>
          <h2 className="text-lg font-semibold text-gray-700 mb-4">
            {search || category !== "Todos" ? "Resultados" : "Todos os Produtos"}
          </h2>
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
        </section>
      </main>
      <footer className="text-center text-xs text-gray-400 py-6">
        © {new Date().getFullYear()} ProdutoFácil — Todos os direitos reservados
      </footer>
    </div>
  );
}
