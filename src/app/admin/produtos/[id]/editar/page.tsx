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
                <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600" />
            </div>
        );
    }

    if (!product) {
        return (
            <div className="text-center py-20 text-gray-400">
                <p>Produto não encontrado.</p>
                <Link href="/admin" className="text-blue-600 underline mt-2 inline-block">Voltar</Link>
            </div>
        );
    }

    return (
        <div>
            <div className="flex items-center gap-3 mb-6">
                <Link href="/admin" className="text-gray-400 hover:text-gray-600 text-sm">
                    ← Voltar
                </Link>
                <h1 className="text-xl font-bold text-gray-800">Editar Produto</h1>
            </div>
            <ProductForm initial={product} onSubmit={handleSubmit} submitLabel="Salvar Alterações" />
        </div>
    );
}
