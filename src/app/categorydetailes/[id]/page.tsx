
import {
  getAllSubCategories,
  getSingleCategory,
} from "@/api/services/routemisr.services";

import Link from "next/link";
import {
  FaFolder,
  FaArrowRight,
  FaArrowLeft,
} from "react-icons/fa";

export default async function CategoryDetails({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const [category, allSubCategories] = await Promise.all([
    getSingleCategory(id),
    getAllSubCategories(id),
  ]);

  if (!category) {
    return (
      <section className="w-[90%] mx-auto my-16">
        <h1 className="text-2xl font-bold text-gray-700">
          Category Not Found
        </h1>

        <Link
          href="/categories"
          className="text-[#16A34A] mt-5 inline-block"
        >
          Back to Categories
        </Link>
      </section>
    );
  }

  return (
    <section className="w-[90%] mx-auto my-12">

      {/* Header */}
      <div className="bg-gradient-to-r from-[#16A34A] to-[#45B99A] rounded-2xl p-8 md:p-10 mb-12 text-white">
        <div className="flex items-center gap-3 mb-3">
          <FaFolder className="text-2xl" />

          <span className="text-sm">
            Choose a subcategory to browse products
          </span>
        </div>

        <h1 className="text-3xl md:text-4xl font-bold">
          {category.name}
        </h1>
      </div>

      {/* Back to Categories */}
      <Link
        href="/categories"
        className="flex items-center gap-3 text-gray-600 text-lg mb-10 hover:text-[#16A34A] transition-colors"
      >
        <FaArrowLeft />
        Back to Categories
      </Link>

      {/* Subcategories Count */}
      <h2 className="text-2xl font-bold text-gray-800 mb-8">
        {allSubCategories?.length ?? 0} Subcategories in {category.name}
      </h2>

      {/* Subcategories */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {allSubCategories?.map((subcategory) => (
          <Link
            key={subcategory._id}
            href={`/products?subcategory=${subcategory._id}`}
            className="group min-h-[170px] p-8 rounded-2xl flex flex-col items-start justify-center gap-5 transition-all duration-300 hover:shadow-lg hover:bg-green-50/30"
          >
            <div className="w-16 h-16 rounded-xl bg-[#E8F5EF] flex items-center justify-center">
              <FaFolder className="text-3xl text-[#16A34A]" />
            </div>

            <div>
              <h2 className="text-lg font-semibold text-gray-700 transition-colors duration-300 group-hover:text-[#16A34A]">
                {subcategory.name}
              </h2>

              <p className="flex items-center gap-2 text-sm text-[#16A34A] mt-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                Browse Products
                <FaArrowRight />
              </p>
            </div>
          </Link>
        ))}
      </div>

    </section>
  );
}
