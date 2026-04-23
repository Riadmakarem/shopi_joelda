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
            className="bg-white rounded-xl shadow hover:shadow-md transition-shadow overflow-hidden group"
        >
            <div className="relative h-52 w-full bg-gray-100">
                <Image
                    src={thumb}
                    alt={product.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                    sizes="(max-width: 640px) 100vw, 33vw"
                />
                {product.status === "out_of_stock" && (
                    <span className="absolute top-2 left-2 bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                        Esgotado
                    </span>
                )}
                {product.featured && product.status === "active" && (
                    <span className="absolute top-2 right-2 bg-yellow-400 text-yellow-900 text-xs px-2 py-1 rounded-full font-semibold">
                        Destaque
                    </span>
                )}
            </div>
            <div className="p-4">
                <p className="text-xs text-gray-400 uppercase tracking-wide mb-1">{product.category}</p>
                <h3 className="font-semibold text-gray-800 text-sm leading-snug mb-2 line-clamp-2">{product.name}</h3>
                <p className="text-blue-600 font-bold text-lg">
                    {product.price.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}
                </p>
            </div>
        </Link>
    );
}
