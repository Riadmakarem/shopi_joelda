import Image from "next/image";
import Link from "next/link";
import { Product } from "@/types/product";

interface Props {
    product: Product;
}

export default function ProductCard({ product }: Props) {
    const thumb = product.images?.[0] ?? "/placeholder.png";

    return (
        <Link
            href={`/produtos/${product.id}`}
            className="group bg-white rounded-2xl shadow-sm hover:shadow-xl hover:shadow-violet-500/10 transition-all duration-300 overflow-hidden border border-slate-100 hover:-translate-y-1 block"
        >
            <div className="relative h-52 w-full bg-slate-50 overflow-hidden">
                <Image
                    src={thumb}
                    alt={product.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 640px) 100vw, 33vw"
                />
                {product.status === "out_of_stock" && (
                    <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px] flex items-center justify-center">
                        <span className="bg-red-500 text-white text-xs px-3 py-1.5 rounded-full font-bold uppercase tracking-wide shadow-lg">
                            Esgotado
                        </span>
                    </div>
                )}
                {product.featured && product.status === "active" && (
                    <span className="absolute top-2.5 right-2.5 bg-amber-400 text-amber-950 text-xs px-2.5 py-1 rounded-full font-bold uppercase tracking-wider shadow-md">
                        ⭐ Destaque
                    </span>
                )}
            </div>
            <div className="p-4">
                <p className="text-xs text-violet-500 font-semibold uppercase tracking-widest mb-1">{product.category}</p>
                <h3 className="font-semibold text-slate-800 text-sm leading-snug mb-2.5 line-clamp-2 group-hover:text-violet-700 transition-colors">
                    {product.name}
                </h3>
                <p className="text-violet-700 font-black text-lg">
                    {product.price.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}
                </p>
            </div>
        </Link>
    );
}
