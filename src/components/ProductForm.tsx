"use client";

import { useState } from "react";
import { Product } from "@/types/product";
import { storage } from "@/lib/firebase";
import { ref, uploadBytesResumable, getDownloadURL } from "firebase/storage";

const CATEGORIES = ["Roupas", "Eletrônicos", "Casa", "Alimentos", "Outros"];

interface Props {
    initial?: Partial<Product>;
    onSubmit: (data: Omit<Product, "id">) => Promise<void>;
    submitLabel?: string;
}

export default function ProductForm({ initial, onSubmit, submitLabel = "Salvar" }: Props) {
    const [name, setName] = useState(initial?.name ?? "");
    const [price, setPrice] = useState(initial?.price?.toString() ?? "");
    const [description, setDescription] = useState(initial?.description ?? "");
    const [category, setCategory] = useState(initial?.category ?? CATEGORIES[0]);
    const [status, setStatus] = useState<Product["status"]>(initial?.status ?? "active");
    const [featured, setFeatured] = useState(initial?.featured ?? false);
    const [images, setImages] = useState<string[]>(initial?.images ?? []);
    const [uploading, setUploading] = useState(false);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");

    async function handleImageUpload(e: React.ChangeEvent<HTMLInputElement>) {
        const files = Array.from(e.target.files ?? []);
        if (!files.length) return;
        setUploading(true);
        const urls: string[] = [];
        for (const file of files) {
            const storageRef = ref(storage, `products/${Date.now()}_${file.name}`);
            await new Promise<void>((resolve, reject) => {
                const task = uploadBytesResumable(storageRef, file);
                task.on("state_changed", null, reject, async () => {
                    const url = await getDownloadURL(task.snapshot.ref);
                    urls.push(url);
                    resolve();
                });
            });
        }
        setImages((prev) => [...prev, ...urls]);
        setUploading(false);
    }

    function removeImage(index: number) {
        setImages((prev) => prev.filter((_, i) => i !== index));
    }

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        setError("");
        const parsedPrice = parseFloat(price.replace(",", "."));
        if (isNaN(parsedPrice) || parsedPrice < 0) {
            setError("Preço inválido.");
            return;
        }
        setSaving(true);
        try {
            await onSubmit({
                name,
                price: parsedPrice,
                description,
                category,
                status,
                featured,
                images,
            });
        } catch {
            setError("Erro ao salvar produto. Tente novamente.");
        } finally {
            setSaving(false);
        }
    }

    return (
        <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow p-6 space-y-5">
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Nome *</label>
                <input
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-blue-400"
                    placeholder="Nome do produto"
                />
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Preço (R$) *</label>
                    <input
                        required
                        value={price}
                        onChange={(e) => setPrice(e.target.value)}
                        className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-blue-400"
                        placeholder="0,00"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Categoria *</label>
                    <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-blue-400 bg-white"
                    >
                        {CATEGORIES.map((c) => (
                            <option key={c} value={c}>{c}</option>
                        ))}
                    </select>
                </div>
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Descrição</label>
                <textarea
                    rows={4}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-blue-400 resize-none"
                    placeholder="Descreva o produto..."
                />
            </div>

            <div className="flex gap-6">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
                    <div className="flex gap-3">
                        {(["active", "out_of_stock"] as const).map((s) => (
                            <label key={s} className="flex items-center gap-1.5 text-sm cursor-pointer">
                                <input
                                    type="radio"
                                    name="status"
                                    value={s}
                                    checked={status === s}
                                    onChange={() => setStatus(s)}
                                    className="accent-blue-600"
                                />
                                {s === "active" ? "Ativo" : "Esgotado"}
                            </label>
                        ))}
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Destaque</label>
                    <label className="flex items-center gap-2 text-sm cursor-pointer">
                        <input
                            type="checkbox"
                            checked={featured}
                            onChange={(e) => setFeatured(e.target.checked)}
                            className="accent-blue-600 w-4 h-4"
                        />
                        Exibir em destaque
                    </label>
                </div>
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Imagens</label>
                <label className="inline-flex items-center gap-2 cursor-pointer bg-gray-50 border border-dashed border-gray-300 rounded-lg px-4 py-2 text-sm text-gray-500 hover:border-blue-400 transition-colors">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                    </svg>
                    {uploading ? "Enviando..." : "Enviar imagens"}
                    <input
                        type="file"
                        accept="image/*"
                        multiple
                        className="hidden"
                        onChange={handleImageUpload}
                        disabled={uploading}
                    />
                </label>
                {images.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-3">
                        {images.map((img, i) => (
                            <div key={i} className="relative group">
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img src={img} alt="" className="h-20 w-20 object-cover rounded-lg border" />
                                <button
                                    type="button"
                                    onClick={() => removeImage(i)}
                                    className="absolute -top-1.5 -right-1.5 bg-red-500 text-white rounded-full w-5 h-5 text-xs flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                                >
                                    ×
                                </button>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {error && <p className="text-red-500 text-sm">{error}</p>}

            <button
                type="submit"
                disabled={saving || uploading}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 rounded-lg transition-colors disabled:opacity-60"
            >
                {saving ? "Salvando..." : submitLabel}
            </button>
        </form>
    );
}
