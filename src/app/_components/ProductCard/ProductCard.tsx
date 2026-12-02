import { FaCodeCompare } from "react-icons/fa6";

import { FaRegHeart, FaEye, FaStar } from "react-icons/fa";
import { ProductType } from "@/api/types/routemisr.type";
import AddBtn from "../AddBtn/AddBtn";
export default function ProductCard({ product }: { product: ProductType }) {
  return (
    <>
      <div className="">
        <div className="relative p-3 overflow-hidden">
          <img
            src={product.imageCover}
            alt={product.title}
            className="w-full h-[230px] object-contain transition-transform duration-300 group-hover:scale-105"
          />

          {product.priceAferDiscount && (
            <span className="absolute top-4 left-4 bg-red-500 text-white text-xs font-semibold px-2 py-1 rounded">
              Sale
            </span>
          )}

          <div className="absolute top-4 right-4 flex flex-col gap-2">
            <button className="w-9 h-9 bg-white shadow-md rounded-md flex items-center justify-center text-gray-600 hover:bg-[#16A34A] hover:text-white transition-colors">
              <FaRegHeart />
            </button>

            <button className="w-9 h-9 bg-white shadow-md rounded-md flex items-center justify-center text-gray-600 hover:bg-[#16A34A] hover:text-white transition-colors">
              <FaEye />
            </button>

            <button className="w-9 h-9 bg-white shadow-md rounded-md flex items-center justify-center text-gray-600 hover:bg-[#16A34A] hover:text-white transition-colors">
              <FaCodeCompare />
            </button>
          </div>
        </div>

        <div className="p-4">
          <p className="text-xs text-[#16A34A] font-medium mb-2">
            {product.category.name}
          </p>

          <h2 className="text-sm font-semibold text-gray-800 line-clamp-2 min-h-10">
            {product.title}
          </h2>

         
          <div className="flex items-center gap-1 mt-3 mb-4">
            <div className="flex text-yellow-400">
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
            </div>

            <span className="text-sm text-gray-600">
              {product.ratingsAverage}
            </span>

            <span className="text-xs text-gray-400">
              ({product.ratingsQuantity})
            </span>
          </div>

          
          <div className="flex items-center justify-between gap-2 border-t border-gray-100 pt-3">
            <div>
              {product.priceAferDiscount ? (
                <div className="flex flex-col">
                  <span className="text-lg font-bold text-[#16A34A]">
                    {product.priceAferDiscount} EGP
                  </span>

                  <span className="text-xs text-gray-400 line-through">
                    {product.price} EGP
                  </span>
                </div>
              ) : (
                <span className="text-lg font-bold text-gray-800">
                  {product.price} EGP
                </span>
              )}
            </div>

        <AddBtn id={product.id} classes="size-9 min-w-9 rounded-3xl bg-[#16A34A] hover:bg-[#128239] text-white text-xl font-bold cursor-pointer transition-colors" word="+"/>
          </div>
        </div>
      </div>
    </>
  );
}
