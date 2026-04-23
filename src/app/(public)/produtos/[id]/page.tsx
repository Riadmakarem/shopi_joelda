"use client";

import { useEffect, useState } from "react";
import { useParams, notFound } from "next/navigation";
import Image from "next/image";
import { getProductById } from "@/lib/products";
import { Product } from "@/types/product";

const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "5500000000000";

export default function ProductPage() {
    const { id } = useParams<{ id: string }>();
    const [product, setProduct] = useState<Product | null>(null);
    const [loading, setLoading] = useState(true);
    const [activeImage, setActiveImage] = useState(0);

    useEffect(() => {
        if (!id) return;
        getProductById(id).then((data) => {
            setProduct(data);
            setLoading(false);
        });
    }, [id]);

    if (loading) {
        return (
            <div className="flex items-center justify-center h-64">
                <div className="animate-spin rounded-full h-10 w-10 border-4 border-violet-200 border-t-violet-600" />
            </div>
        );
    }

    if (!product) return notFound();

    const whatsappMsg = encodeURIComponent(
        `Olá! Tenho interesse no produto: *${product.name}* — R$ ${product.price.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}`
    );
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappMsg}`;

    return (
        <div className="max-w-5xl mx-auto">
            {/* Breadcrumb */}
            <nav className="flex items-center gap-2 text-sm text-slate-400 mb-6 font-medium">
                <a href="/" className="hover:text-violet-600 transition-colors">Início</a>
                <span>/</span>
                <a href="/produtos" className="hover:text-violet-600 transition-colors">Produtos</a>
                <span>/</span>
                <span className="text-slate-600 truncate max-w-48">{product.name}</span>
            </nav>

            <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/60 overflow-hidden md:flex border border-slate-100">
                {/* Images */}
                <div className="md:w-[45%] p-4 md:p-6 border-b md:border-b-0 md:border-r border-slate-100">
                    <div className="relative h-72 md:h-[28rem] bg-slate-50 rounded-2xl overflow-hidden">
                        {product.images?.length ? (
                            <Image
                                src={product.images[activeImage]}
                                alt={product.name}
                                fill
                                className="object-cover transition-transform duration-500 hover:scale-105"
                            />
                        ) : (
                            <div className="flex items-center justify-center h-full text-slate-300 text-6xl">📦</div>
                        )}
                        {product.status === "out_of_stock" && (
                            <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px] flex items-center justify-center">
                                <span className="bg-red-500 text-white font-bold uppercase tracking-wider px-5 py-2.5 rounded-xl shadow-lg text-sm">Esgotado</span>
                            </div>
                        )}
                        {product.featured && product.status === "active" && (
                            <span className="absolute top-3 right-3 bg-amber-400 text-amber-950 text-xs px-3 py-1.5 rounded-full font-bold uppercase tracking-wider shadow-md">
                                ⭐ Destaque
                            </span>
                        )}
                    </div>
                    {product.images?.length > 1 && (
                        <div className="flex gap-2 pt-3 overflow-x-auto pb-1">
                            {product.images.map((img, i) => (
                                <button
                                    key={i}
                                    onClick={() => setActiveImage(i)}
                                    className={`relative shrink-0 h-16 w-16 rounded-xl overflow-hidden transition-all duration-200 ${i === activeImage
                                            ? "ring-2 ring-violet-500 ring-offset-2 shadow-md"
                                            : "opacity-60 hover:opacity-100 ring-1 ring-slate-200"
                                        }`}
                                >
                                    <Image src={img} alt="" fill className="object-cover" />
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                {/* Details */}
                <div className="md:w-[55%] p-6 md:p-10 flex flex-col justify-between">
                    <div>
                        <span className="inline-block bg-violet-100 text-violet-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest mb-4">
                            {product.category}
                        </span>
                        <h1 className="text-2xl md:text-3xl font-black text-slate-900 mb-4 leading-tight tracking-tight">{product.name}</h1>
                        <p className="text-3xl md:text-4xl font-black text-violet-700 mb-6">
                            {product.price.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}
                        </p>
                        <div className="w-12 h-1 bg-violet-200 rounded-full mb-6"></div>
                        <p className="text-slate-600 text-base leading-relaxed whitespace-pre-line">{product.description}</p>
                    </div>

                    <div className="mt-8">
                        {product.status === "active" ? (
                            <a
                                href={whatsappUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center justify-center gap-3 w-full bg-emerald-500 hover:bg-emerald-600 text-white text-base font-bold py-4 rounded-2xl transition-all shadow-lg shadow-emerald-500/25 hover:-translate-y-0.5 active:scale-95"
                            >
                                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.327.097.144.436.696.931 1.144.643.581 1.179.761 1.325.848.144.086.231.072.318-.029l.346-.434c.115-.144.231-.116.361-.072.13.043.822.39 1.053.477.101.038.225.068.324.08.066.012.164.218.066.623z" /></svg>
                                Quero Comprar no WhatsApp
                            </a>
                        ) : (
                            <button
                                disabled
                                className="flex items-center justify-center w-full bg-slate-100 text-slate-400 font-bold uppercase tracking-wider py-4 rounded-2xl cursor-not-allowed text-sm"
                            >
                                Produto Esgotado
                            </button>
                        )}
                        <p className="text-center text-xs text-slate-400 mt-3 font-medium">
                            Atendimento direto via WhatsApp — rápido e sem complicação
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
