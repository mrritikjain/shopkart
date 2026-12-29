import ProductCard from"../components/productCard";
import type { Product } from "../types/product";

const products: Product[] = [
  {
    id: "101",
    name: "Nike Running Shoes",
    price: 2500,
    category: "Footwear",
    inStock: true,
    description: "Comfortable running shoes",
    status: "active",
    rating:4,
    brand:"nike"
  },
  {
    id: "102",
    name: "Classic Watch",
    price: 1500,
    category: "Accessories",
    inStock: true,
    status: "active",
    brand:"Puma"
  },
  {
    id: "103",
    name: "Wireless Headphones",
    price: 3500,
    category: "Electronics",
    inStock: false,
    status: "draft",
    rating: 3.5,
    brand:"Reebook",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-100 px-8 py-12">
      <h1 className="mb-8 text-center text-4xl font-bold text-blue-600">
        ShopKart Products
      </h1>

      <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
          />
        ))}
      </div>
    </main>
  );
}