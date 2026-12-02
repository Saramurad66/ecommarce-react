import { getAllCategories } from "@/api/services/routemisr.services";
import OneCategry from "@/app/_components/CategoryCard/CategoryCard";
import Link from "next/link";

export default async function FeaturedCategories() {
  const allCategories = await getAllCategories();

  console.log("ALL CATEGORIES:", allCategories);

  return (
    <section className="w-[90%] mx-auto my-16">
      <div className="mb-12">
        <h1 className="text-3xl md:text-4xl font-bold border-s-8 border-[#16A34A] ps-3">
          Shop By <span className="text-[#16A34A]">Category</span>
        </h1>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-x-6 gap-y-10">
        {allCategories?.map((category) => (
          <Link
            href={`/categorydetailes/${category._id}`}
            key={category._id}
            className="cursor-pointer shadow hover:shadow-2xl rounded-xl transition-all duration-300"
          >
            <OneCategry category={category} />
          </Link>
        ))}
      </div>
    </section>
  );
}