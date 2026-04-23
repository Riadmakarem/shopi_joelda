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
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />
      <main className="max-w-6xl mx-auto px-4 py-8 w-full flex-1">

        {/* Hero */}
        <section className="relative overflow-hidden bg-gradient-to-br from-violet-700 via-violet-600 to-indigo-600 text-white rounded-3xl p-8 md:p-14 mb-10 shadow-2xl shadow-violet-500/20">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(255,255,255,0.1)_0%,_transparent_60%)]"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-800/40 rounded-full -translate-x-16 translate-y-24 blur-3xl"></div>
          <div className="relative z-10 max-w-2xl">
            <span className="inline-block bg-white/15 backdrop-blur-sm text-white/90 text-xs font-bold uppercase tracking-widest px-3 py-1.5 rounded-full mb-5 border border-white/20">
              🛍️ Catálogo Online
            </span>
            <h1 className="text-4xl md:text-5xl font-black tracking-tight mb-4 leading-tight">
              Encontre o produto<br />
              <span className="text-amber-300">perfeito para você</span>
            </h1>
            <p className="text-white/80 text-base md:text-lg mb-8 leading-relaxed">
              Compre direto com o vendedor via WhatsApp. Sem taxas, sem complicação.
            </p>
            <div className="relative max-w-lg">
              <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                placeholder="Buscar produtos..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-xl px-5 py-3.5 pl-12 text-slate-800 text-sm font-medium outline-none shadow-xl focus:ring-4 focus:ring-violet-400/40 transition-all placeholder:text-slate-400 bg-white"
              />
            </div>
          </div>
        </section>

        {/* Category filters */}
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

        {/* Featured */}
        {featured.length > 0 && category === "Todos" && !search && (
          <section className="mb-10">
            <div className="flex items-center gap-2 mb-5">
              <span className="text-amber-500 text-lg">⭐</span>
              <h2 className="text-lg font-bold text-slate-800">Em Destaque</h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
              {featured.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}

        {/* All products */}
        <section>
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-lg font-bold text-slate-800">
              {search || category !== "Todos" ? `Resultados${filtered.length ? ` (${filtered.length})` : ""}` : "Todos os Produtos"}
            </h2>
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
              <p className="text-base font-medium">Nenhum produto encontrado.</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
              {filtered.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
        </section>
      </main>

      <footer className="border-t border-slate-100 mt-16">
        <div className="max-w-6xl mx-auto px-4 py-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-slate-400">
          <span>© {new Date().getFullYear()} ProdutoFácil — Todos os direitos reservados</span>
          <a href="/admin/login" className="text-slate-300 hover:text-violet-500 transition-colors text-xs">
            Área Administrativa
          </a>
        </div>
      </footer>
    </div>
  );
}
