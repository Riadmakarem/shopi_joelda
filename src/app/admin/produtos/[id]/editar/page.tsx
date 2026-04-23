"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import ProductForm from "@/components/ProductForm";
import { getProductById, updateProduct } from "@/lib/products";
import { Product } from "@/types/product";
import Link from "next/link";

export default function EditProductPage() {
    const { id } = useParams<{ id: string }>();
    const router = useRouter();
    const [product, setProduct] = useState<Product | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!id) return;
        getProductById(id).then((data) => {
            setProduct(data);
            setLoading(false);
        });
    }, [id]);

    async function handleSubmit(data: Omit<Product, "id">) {
        if (!id) return;
        await updateProduct(id, data);
        router.push("/admin");
    }

    if (loading) {
        return (
            <div className="flex items-center justify-center h-64">
                <div className="animate-spin rounded-full h-10 w-10 border-4 border-violet-200 border-t-violet-600" />
            </div>
        );
    }

    if (!product) {
        return (
            <div className="text-center py-20 text-slate-400">
                <p className="text-4xl mb-3">😕</p>
                <p className="font-medium">Produto não encontrado.</p>
                <Link href="/admin" className="text-violet-600 hover:text-violet-700 font-semibold mt-3 inline-block">Voltar ao painel</Link>
            </div>
        );
    }

    return (
        <div>
            <div className="flex items-center gap-3 mb-8">
                <Link href="/admin" className="flex items-center gap-1.5 text-slate-400 hover:text-slate-600 text-sm font-medium transition-colors">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
                    Voltar
                </Link>
                <span className="text-slate-200">/</span>
                <h1 className="text-xl font-black text-slate-900">Editar Produto</h1>
                <span className="text-slate-300 text-sm font-medium truncate max-w-48">{product.name}</span>
            </div>
            <ProductForm initial={product} onSubmit={handleSubmit} submitLabel="Salvar Alterações" />
        </div>
    );
}
