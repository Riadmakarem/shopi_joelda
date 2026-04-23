"use client";

import { useRouter } from "next/navigation";
import ProductForm from "@/components/ProductForm";
import { createProduct } from "@/lib/products";
import { Product } from "@/types/product";
import Link from "next/link";

export default function NovoProductPage() {
    const router = useRouter();

    async function handleSubmit(data: Omit<Product, "id">) {
        await createProduct(data);
        router.push("/admin");
    }

    return (
        <div>
            <div className="flex items-center gap-3 mb-6">
                <Link href="/admin" className="text-gray-400 hover:text-gray-600 text-sm">
                    ← Voltar
                </Link>
                <h1 className="text-xl font-bold text-gray-800">Novo Produto</h1>
            </div>
            <ProductForm onSubmit={handleSubmit} submitLabel="Criar Produto" />
        </div>
    );
}
