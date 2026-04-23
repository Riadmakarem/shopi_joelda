export interface Product {
    id?: string;
    name: string;
    price: number;
    description: string;
    category: string;
    images: string[];
    status: "active" | "out_of_stock";
    featured: boolean;
    createdAt?: Date;
    updatedAt?: Date;
}
