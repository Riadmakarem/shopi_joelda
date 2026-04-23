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
            <div className="flex items-center gap-3 mb-8">
                <Link href="/admin" className="flex items-center gap-1.5 text-slate-400 hover:text-slate-600 text-sm font-medium transition-colors">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
                    Voltar
                </Link>
                <span className="text-slate-200">/</span>
                <h1 className="text-xl font-black text-slate-900">Novo Produto</h1>
            </div>
            <ProductForm onSubmit={handleSubmit} submitLabel="Criar Produto" />
        </div>
    );
}
