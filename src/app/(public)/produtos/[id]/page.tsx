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
                <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600" />
            </div>
        );
    }

    if (!product) return notFound();

    const whatsappMsg = encodeURIComponent(
        `Olá! Tenho interesse no produto: *${product.name}* — R$ ${product.price.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}`
    );
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappMsg}`;

    return (
        <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-2xl shadow overflow-hidden md:flex gap-0">
                {/* Images */}
                <div className="md:w-1/2">
                    <div className="relative h-72 md:h-96 bg-gray-100">
                        {product.images?.length ? (
                            <Image
                                src={product.images[activeImage]}
                                alt={product.name}
                                fill
                                className="object-cover"
                            />
                        ) : (
                            <div className="flex items-center justify-center h-full text-gray-300 text-6xl">📦</div>
                        )}
                        {product.status === "out_of_stock" && (
                            <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                                <span className="bg-red-500 text-white font-bold px-4 py-2 rounded-lg text-lg">Esgotado</span>
                            </div>
                        )}
                    </div>
                    {product.images?.length > 1 && (
                        <div className="flex gap-2 p-3 bg-gray-50">
                            {product.images.map((img, i) => (
                                <button
                                    key={i}
                                    onClick={() => setActiveImage(i)}
                                    className={`relative h-14 w-14 rounded border-2 overflow-hidden ${i === activeImage ? "border-blue-600" : "border-transparent"
                                        }`}
                                >
                                    <Image src={img} alt="" fill className="object-cover" />
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                {/* Details */}
                <div className="md:w-1/2 p-6 flex flex-col justify-between">
                    <div>
                        <p className="text-xs text-gray-400 uppercase tracking-wide mb-1">{product.category}</p>
                        <h1 className="text-2xl font-bold text-gray-800 mb-2">{product.name}</h1>
                        <p className="text-3xl font-extrabold text-blue-600 mb-4">
                            {product.price.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}
                        </p>
                        <p className="text-gray-600 text-sm leading-relaxed whitespace-pre-line">{product.description}</p>
                    </div>

                    <div className="mt-6">
                        {product.status === "active" ? (
                            <a
                                href={whatsappUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="block w-full bg-green-500 hover:bg-green-600 text-white text-center font-semibold py-3 rounded-xl transition-colors"
                            >
                                💬 Entrar em Contato via WhatsApp
                            </a>
                        ) : (
                            <button
                                disabled
                                className="block w-full bg-gray-300 text-gray-500 text-center font-semibold py-3 rounded-xl cursor-not-allowed"
                            >
                                Produto Esgotado
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
