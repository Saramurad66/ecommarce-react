import { getSingleProduct } from "@/api/services/routemisr.services";
import AddBtn from "@/app/_components/AddBtn/AddBtn";

import React from "react";
import { FaRegHeart, FaShareAlt, FaStar } from "react-icons/fa";

// https://ecommerce.routemisr.com/api/v1/products/6428de2adc1175abc65ca05b
export default async function productdetailes(props: {
  params: Promise<{ id: string }>;
}) {
  const params = await props.params;
  const id = params.id;

 

  const myProduct = await getSingleProduct(id);

  return (
    <section className="w-[95%] max-w-[1472px] mx-auto my-10">
      <div className="grid grid-cols-1 lg:grid-cols-[376px_minmax(0,1fr)] gap-6 lg:gap-8">
        {/* Product Images */}
        <div className="flex flex-col gap-5">
          {/* Main Image */}
          <div className="w-full h-[420px] md:h-[570px] bg-[#F8F9FA] rounded-lg overflow-hidden flex items-center justify-center">
            <img
              src={myProduct?.imageCover}
              alt={myProduct?.title || "Product"}
              className="w-full h-full object-contain p-4"
            />
          </div>

          {/* Thumbnail Images */}
          <div className="grid grid-cols-4 gap-3">
        {myProduct?.images.map((src)=> <div key={src}  className="w-full h-full object-contain">
          <img src={src} alt={src}/>
        </div>)}
          </div>
        </div>

        {/* Product Information */}
        <div className="flex flex-col justify-between min-h-[650px] lg:min-h-[776px] py-2 lg:px-2">
          {/* Category & Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="text-xs text-[#16A34A] bg-green-50 px-3 py-1 rounded-full">
                {myProduct?.category?.name}
              </span>

              <span className="text-xs text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
                {myProduct?.brand?.name}
              </span>
            </div>

            {/* Title */}
            <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-3">
              {myProduct?.title}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-2 mb-5">
              <div className="flex text-[#E5A000] gap-0.5">
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar className="text-gray-300" />
              </div>

              <span className="text-sm text-gray-600">
                {myProduct?.ratingsAverage}
              </span>

              <span className="text-sm text-gray-400">
                ({myProduct?.ratingsQuantity} reviews)
              </span>
            </div>

            {/* Price */}
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-800">
                {myProduct?.priceAferDiscount || myProduct?.price} EGP
              </h2>
            </div>

            {/* Stock */}
            <div className="flex items-center gap-2 mb-10">
              <span className="w-2 h-2 rounded-full bg-[#16A34A]"></span>
              <span className="text-sm text-[#16A34A]">In Stock</span>
            </div>

            {/* Description */}
            <p className="text-sm text-gray-500 leading-7 mb-7">
              {myProduct?.description}
            </p>

            {/* Quantity */}
            <div className="mb-8">
              <p className="text-sm text-gray-600 mb-3">Quantity</p>

              <div className="flex items-center gap-5">
                <div className="flex items-center border border-gray-200 rounded-md overflow-hidden">
                  <button className="w-12 h-10 text-gray-500 hover:bg-gray-100">
                    −
                  </button>

                  <span className="w-12 h-10 flex items-center justify-center border-x border-gray-200 text-sm">
                    1
                  </span>

                  <button className="w-12 h-10 text-gray-500 hover:bg-gray-100">
                    +
                  </button>
                </div>

                <span className="text-xs text-gray-400">
                  {myProduct?.quantity} available
                </span>
              </div>
            </div>
          </div>

          {/* Total Price */}
          <div className="flex items-center justify-between mb-5">
            <span className="text-sm text-gray-500">Total Price</span>

            <span className="text-xl font-bold text-[#16A34A]">
              {myProduct?.priceAferDiscount || myProduct?.price}.00 EGP
            </span>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
            <AddBtn id={id} classes="h-12 rounded-lg bg-[#16A34A]  text-white flex items-center justify-center gap-2 font-medium transition-colors cursor-pointer" word="Add to Cart"/>

            <button className="h-12 rounded-lg bg-[#101828] text-white flex items-center justify-center gap-2 font-medium transition-colors">
              <i className="fa-solid fa-bolt"></i>
              Buy Now
            </button>
          </div>

          {/* Wishlist */}
          <div className="flex items-center w-full h-[52px] border-2 border-[#E5E7EB] rounded-xl overflow-hidden mb-7">
            <button className="flex-1 h-full flex items-center justify-center gap-2 px-4 text-m text-gray-600 transition-colors">
              <FaRegHeart className="text-base" />
              <span>Add to Wishlist</span>
            </button>

            <button className="w-[52px] h-full flex items-center justify-center text-gray-500 hover:text-[#16A34A] transition-colors">
              <FaShareAlt className="text-sm" />
            </button>
          </div>

          {/* Services */}
          <div className="grid grid-cols-3 gap-3 pt-2">
            <div className="flex flex-col sm:flex-row items-center gap-2 text-center sm:text-left">
              <i className="fa-solid fa-truck-fast text-[#45B99A] text-lg"></i>

              <div>
                <p className="text-xs font-semibold text-gray-700">
                  Free Delivery
                </p>
                <p className="text-[10px] text-gray-400">Fast delivery</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-2 text-center sm:text-left">
              <i className="fa-solid fa-rotate-left text-[#45B99A] text-lg"></i>

              <div>
                <p className="text-xs font-semibold text-gray-700">
                  30 Days Return
                </p>
                <p className="text-[10px] text-gray-400">Easy returns</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-2 text-center sm:text-left">
              <i className="fa-solid fa-shield-halved text-[#45B99A] text-lg"></i>

              <div>
                <p className="text-xs font-semibold text-gray-700">
                  Secure Payment
                </p>
                <p className="text-[10px] text-gray-400">Safe checkout</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
