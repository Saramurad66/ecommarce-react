import { getAllProducts } from "@/api/services/routemisr.services";
import ProductCard from "../ProductCard/ProductCard";
import Link from "next/link";

export default async function FeaturdProducts() {
  const allProducts = await getAllProducts();

  console.log("dataaaa", allProducts);

  return (
    <section className="w-[90%] mx-auto my-12">
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold border-s-8 border-[#16A34A] ps-3">
          Featured <span className="text-[#16A34A]">Products</span>
        </h1>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
        {allProducts?.map((product) => (
          <Link
            href={`/productdetailes/${product.id}`}
            className="group bg-white border border-gray-200 rounded-xl overflow-hidden transition-all duration-300 ease-in-out hover:-translate-y-2 hover:shadow-xl hover:border-[#16A34A]"
            key={product.id}
          >
            <ProductCard key={product.id} product={product} />
          </Link>
        ))}
      </div>
    </section>
  );
}
