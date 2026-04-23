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

    const inputClass = "w-full bg-white border-2 border-slate-200 focus:border-violet-500 focus:ring-4 focus:ring-violet-100 rounded-xl px-4 py-2.5 text-sm outline-none transition-all placeholder:text-slate-400 font-medium";
    const labelClass = "block text-sm font-semibold text-slate-700 mb-1.5";

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            {/* Basic info */}
            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 space-y-5">
                <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider">Informações do Produto</h3>

                <div>
                    <label className={labelClass}>Nome do produto *</label>
                    <input
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className={inputClass}
                        placeholder="Ex: Camiseta Básica Branca"
                    />
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className={labelClass}>Preço (R$) *</label>
                        <div className="relative">
                            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-sm font-semibold">R$</span>
                            <input
                                required
                                value={price}
                                onChange={(e) => setPrice(e.target.value)}
                                className={`${inputClass} pl-9`}
                                placeholder="0,00"
                            />
                        </div>
                    </div>
                    <div>
                        <label className={labelClass}>Categoria *</label>
                        <select
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                            className={inputClass}
                        >
                            {CATEGORIES.map((c) => (
                                <option key={c} value={c}>{c}</option>
                            ))}
                        </select>
                    </div>
                </div>

                <div>
                    <label className={labelClass}>Descrição</label>
                    <textarea
                        rows={4}
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        className={`${inputClass} resize-none`}
                        placeholder="Descreva o produto, materiais, tamanhos disponíveis..."
                    />
                </div>
            </div>

            {/* Status & featured */}
            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
                <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-4">Disponibilidade</h3>
                <div className="flex flex-col sm:flex-row gap-6">
                    <div>
                        <p className={labelClass}>Status</p>
                        <div className="flex gap-3">
                            {(["active", "out_of_stock"] as const).map((s) => (
                                <label
                                    key={s}
                                    className={`flex items-center gap-2 text-sm font-medium cursor-pointer px-3.5 py-2 rounded-xl border-2 transition-all ${status === s
                                        ? s === "active"
                                            ? "border-emerald-500 bg-emerald-50 text-emerald-700"
                                            : "border-red-400 bg-red-50 text-red-600"
                                        : "border-slate-200 text-slate-500 hover:border-slate-300"
                                        }`}
                                >
                                    <input
                                        type="radio"
                                        name="status"
                                        value={s}
                                        checked={status === s}
                                        onChange={() => setStatus(s)}
                                        className="sr-only"
                                    />
                                    <span>{s === "active" ? "✅ Ativo" : "⚠️ Esgotado"}</span>
                                </label>
                            ))}
                        </div>
                    </div>

                    <div>
                        <p className={labelClass}>Destaque</p>
                        <label className={`flex items-center gap-2 text-sm font-medium cursor-pointer px-3.5 py-2 rounded-xl border-2 transition-all w-fit ${featured ? "border-amber-400 bg-amber-50 text-amber-700" : "border-slate-200 text-slate-500 hover:border-slate-300"
                            }`}>
                            <input
                                type="checkbox"
                                checked={featured}
                                onChange={(e) => setFeatured(e.target.checked)}
                                className="sr-only"
                            />
                            ⭐ Exibir em destaque
                        </label>
                    </div>
                </div>
            </div>

            {/* Images */}
            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
                <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-4">Imagens</h3>
                <label className={`flex items-center gap-3 cursor-pointer w-full border-2 border-dashed rounded-xl px-5 py-4 text-sm font-medium transition-all ${uploading
                    ? "border-violet-300 bg-violet-50 text-violet-500"
                    : "border-slate-200 text-slate-500 hover:border-violet-400 hover:bg-violet-50 hover:text-violet-600"
                    }`}>
                    {uploading ? (
                        <>
                            <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" /></svg>
                            Enviando imagens...
                        </>
                    ) : (
                        <>
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                            Clique para enviar imagens <span className="text-slate-400 font-normal">(JPG, PNG, WebP)</span>
                        </>
                    )}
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
                    <div className="flex flex-wrap gap-3 mt-4">
                        {images.map((img, i) => (
                            <div key={i} className="relative group">
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img src={img} alt="" className="h-24 w-24 object-cover rounded-xl border-2 border-slate-100" />
                                <button
                                    type="button"
                                    onClick={() => removeImage(i)}
                                    className="absolute -top-2 -right-2 bg-red-500 hover:bg-red-600 text-white rounded-full w-6 h-6 text-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all shadow-md"
                                >
                                    ×
                                </button>
                                {i === 0 && (
                                    <span className="absolute bottom-1.5 left-1.5 bg-black/50 text-white text-xs px-1.5 py-0.5 rounded-md font-medium">
                                        Capa
                                    </span>
                                )}
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {error && (
                <div className="flex items-center gap-2.5 bg-red-50 text-red-600 text-sm font-medium p-3.5 rounded-xl border border-red-100">
                    <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                    {error}
                </div>
            )}

            <button
                type="submit"
                disabled={saving || uploading}
                className="w-full bg-violet-600 hover:bg-violet-700 text-white font-bold py-3.5 rounded-xl transition-all shadow-lg shadow-violet-500/20 hover:-translate-y-0.5 active:scale-95 disabled:opacity-60 disabled:hover:translate-y-0 disabled:shadow-none"
            >
                {saving ? (
                    <span className="flex items-center justify-center gap-2">
                        <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" /></svg>
                        Salvando...
                    </span>
                ) : submitLabel}
            </button>
        </form>
    );
}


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
