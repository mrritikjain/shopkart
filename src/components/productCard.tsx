import type { Product } from "@/types/product";

interface ProductCardProps{
  product : Product;
}

export default  function ProductCard({product,}:ProductCardProps){
  return(
<div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
      <h2 className="text-xl font-bold text-gray-900">
        {product.name}
      </h2>

      <p className="mt-2 text-gray-500">
        {product.category}
      </p>

      <p className="mt-3 text-2xl font-bold text-blue-600">
        ₹{product.price.toLocaleString("en-IN")}
      </p>

      <p className="mt-2 text-sm">
        {product.inStock ? "In Stock" : "Out of Stock"}
      </p>
      <p className="mt-2 text-sm text-cyan-800">
        {product.rating ?? "No rating"}
      </p>
      <p className="mt-2 text-sm text-cyan-800">
        {product.brand?.toUpperCase() ?? "Brand not available"}
      </p>
      {product.description && (
        <p className="mt-2 text-sm text-gray-500">
          {product.description}
        </p>
      )}
    </div>
  );
  
}