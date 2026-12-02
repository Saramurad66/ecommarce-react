"use client";
import {
  clearAllCartProducts,
  getLoggeUserCart,
  removeProductFromCart,
  updateProductQuantity,
} from "@/actions/cart.action";
import { useContext, useEffect, useState } from "react";

import { toast } from "sonner";
import { FaSpinner } from "react-icons/fa6";
import {
  FaArrowLeft,
  FaCartShopping,
  FaMinus,
  FaPlus,
  FaTrash,
  FaBoxOpen,
  FaArrowRight,
  FaBagShopping,
  FaTruck,
  FaTag,
  FaLock,
  FaShieldHalved,
} from "react-icons/fa6";
import Link from "next/link";
import { CartData } from "@/api/types/cart.type";
import { CartContext } from "@/context/CartContext";

export default function cart() {
  const [productDetailes, setproductDetailes] = useState<null | CartData>(null);
  const [disaledUpdate, setdisaledUpdate] = useState(false);
  const [updateLoading, setupdateLoading] = useState(false);
  const [currentId, setcurrentId] = useState<null | string>(null);
  const [removeDisabled, setremoveDisabled] = useState(false);
  const [cartId, setcartId] = useState("");
  const [removeTarget, setremoveTarget] = useState<null | {
    id: string;
    count: number;
    title: string;
  }>(null);
  const [showClearModal, setshowClearModal] = useState(false);

  const { numOfCartItems, setnumOfCartItems } = useContext(CartContext);
  async function getUserCart() {
    const res = await getLoggeUserCart();

    if (res.status === "success") {
      setcartId(res.cartId);
      setproductDetailes(res.data);
    }
  }
  async function updateProduct(id: string, newCount: number, sign: string) {
    setcurrentId(id);
    setdisaledUpdate(true);
    setupdateLoading(true);
    const res = await updateProductQuantity(id, newCount);

    if (res.status === "success") {
      toast.success(res.message, { position: "top-center", duration: 2000 });
      setproductDetailes(res.data);
      if (sign === "+") {
        setnumOfCartItems(numOfCartItems + 1);
      } else {
        setnumOfCartItems(numOfCartItems - 1);
      }
      setdisaledUpdate(false);
      setupdateLoading(false);
    } else {
      toast.error(res.message, { position: "top-center", duration: 2000 });
      setdisaledUpdate(false);

      setupdateLoading(false);
    }
  }
  async function removeProduct(productId: string, count: number) {
    setremoveDisabled(true);
    const res = await removeProductFromCart(productId);

    if (res.status === "success") {
      toast.success(res.message, { position: "top-center", duration: 2000 });
      setnumOfCartItems(numOfCartItems - count);
      setremoveDisabled(false);
    } else {
      toast.error(res.message, { position: "top-center", duration: 2000 });
      setremoveDisabled(false);
    }
  }
  async function clearAllProducts() {
    const res = await clearAllCartProducts();
    console.log(res);
    if (res.status === "success") {
      toast.success(res.message, { position: "top-center", duration: 2000 });
      setnumOfCartItems(0);
      setproductDetailes(res.data);
    } else {
      toast.error(res.message, { position: "top-center", duration: 2000 });
    }
  }
  useEffect(() => {
    getUserCart();
  },[]);
  if (!productDetailes) {
    return (
      <div className="flex h-screen my-20 justify-center font-bold text-4xl">
        Loading....
      </div>
    );
  }

  const itemsCount = productDetailes?.products.length;

  return (
    <>
      {productDetailes?.products.length > 0 ? (
        <section className="w-[92%] max-w-7xl mx-auto my-10">
          {/* Breadcrumb */}
          <nav className="text-sm text-slate-500 mb-6">
            <Link href="/" className="hover:text-green-600">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span className="text-slate-900">Shopping Cart</span>
          </nav>

          {/* Title */}
          <div className="flex items-center gap-4">
            <div className="size-14 rounded-2xl bg-green-600 text-white flex items-center justify-center text-2xl">
              <FaCartShopping />
            </div>
            <h1 className="text-4xl font-bold text-slate-900">Shopping Cart</h1>
          </div>
          <p className="mt-2 text-lg text-slate-500">
            You have{" "}
            <span className="text-green-600 font-semibold">
              {itemsCount} {itemsCount === 1 ? "item" : "items"}
            </span>{" "}
            in your cart
          </p>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-8 items-start">
            {/* Items column */}
            <div>
              <div className="space-y-5">
                {productDetailes?.products.map((product) => (
                  <div
                    key={product.product.id}
                    className="flex gap-5 bg-white rounded-2xl border border-slate-100 shadow-md p-6"
                  >
                    <div className="shrink-0 flex flex-col items-center gap-0 w-40">
                      <div className="size-40 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center p-3">
                        <img
                          src={product.product.imageCover}
                          alt={product.product.title}
                          className="h-full w-full object-contain"
                        />
                      </div>
                      <span className="-mt-3 inline-flex items-center gap-1 rounded-full bg-green-600 text-white text-xs font-semibold px-3 py-1 self-end">
                        ✓ In Stock
                      </span>
                    </div>

                    <div className="flex flex-col flex-1 min-w-0">
                      <h3 className="text-xl font-semibold text-slate-900 truncate">
                        {product.product.title}
                      </h3>
                      <div className="mt-2 flex items-center gap-2 text-sm">
                        <span className="rounded-full bg-green-50 text-green-700 px-3 py-1">
                          {product.product.category?.name}
                        </span>
                        <span className="text-slate-300">·</span>
                        <span className="text-slate-500">
                          SKU: {product.product.id.slice(-5).toUpperCase()}
                        </span>
                      </div>
                      <p className="mt-3 text-xl font-bold text-green-600">
                        {product.price} EGP{" "}
                        <span className="text-sm font-normal text-slate-400">
                          per unit
                        </span>
                      </p>

                      <div className="mt-auto flex items-end justify-between pt-4">
                        {/* Quantity */}
                        <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 p-1">
                          <button
                            disabled={disaledUpdate}
                            onClick={() =>
                              updateProduct(
                                product.product.id,
                                product.count - 1,
                                "-",
                              )
                            }
                            className="cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 size-9 rounded-lg text-slate-400 flex items-center justify-center hover:bg-slate-200"
                          >
                            <FaMinus />
                          </button>
                          <div className="w-8 text-center font-semibold flex justify-center">
                            {updateLoading &&
                            product.product.id === currentId ? (
                              <FaSpinner className="animate-spin" />
                            ) : (
                              product.count
                            )}
                          </div>
                          <button
                            disabled={disaledUpdate}
                            onClick={() =>
                              updateProduct(
                                product.product.id,
                                product.count + 1,
                                "+",
                              )
                            }
                            className="cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 size-9 rounded-lg bg-green-600 text-white flex items-center justify-center hover:bg-green-700"
                          >
                            <FaPlus />
                          </button>
                        </div>

                        {/* Total + delete */}
                        <div className="flex items-end gap-4">
                          <div className="text-right">
                            <p className="text-xs text-slate-400">Total</p>
                            <p className="text-2xl font-bold text-slate-900">
                              {product.count * product.price}{" "}
                              <span className="text-base font-normal text-slate-400">
                                EGP
                              </span>
                            </p>
                          </div>
                          <button
                            disabled={removeDisabled}
                            onClick={() =>
                              setremoveTarget({
                                id: product.product.id,
                                count: product.count,
                                title: product.product.title,
                              })
                            }
                            className="cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 size-11 rounded-xl bg-red-50 border border-red-100 text-red-600 flex items-center justify-center hover:bg-red-100"
                            aria-label="Remove item"
                          >
                            <FaTrash />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-5 border-t border-slate-200 flex items-center justify-end">
                <button
                  onClick={() => setshowClearModal(true)}
                  className="cursor-pointer flex items-center gap-2 text-slate-500 hover:text-red-600"
                >
                  <FaTrash /> Clear all items
                </button>
              </div>
            </div>

            {/* Order summary */}
            <aside className="rounded-2xl bg-white border border-slate-100 shadow-md overflow-hidden lg:sticky lg:top-24">
              <div className="bg-gradient-to-r from-green-600 to-green-700 text-white px-6 py-5">
                <div className="flex items-center gap-3 text-xl font-bold">
                  <FaBagShopping /> Order Summary
                </div>
                <p className="mt-1 text-sm">
                  {numOfCartItems} {numOfCartItems === 1 ? "item" : "items"} in
                  your cart
                </p>
              </div>
              <div className="p-6">
                {productDetailes.totalCartPrice >= 500 && (
                  <div className="flex items-center gap-4 rounded-xl bg-green-50 p-4">
                    <div className="size-11 rounded-full bg-green-100 text-green-600 flex items-center justify-center">
                      <FaTruck />
                    </div>
                    <div>
                      <p className="font-bold text-green-700">Free Shipping!</p>
                      <p className="text-sm text-green-700">
                        You qualify for free delivery
                      </p>
                    </div>
                  </div>
                )}

                <div className="flex justify-between text-lg text-slate-600 mt-6">
                  <span>Subtotal</span>
                  <span className="text-slate-900">
                    {productDetailes.totalCartPrice.toLocaleString()} EGP
                  </span>
                </div>
                <div className="flex justify-between text-lg text-slate-600 mt-4">
                  <span>Shipping</span>
                  {productDetailes.totalCartPrice >= 500 ? (
                    <span className="text-green-600 font-semibold">FREE</span>
                  ) : (
                    <span className="text-green-600">
                      Calculated at checkout
                    </span>
                  )}
                </div>
                <div className="flex justify-between items-center border-t border-dashed border-slate-200 mt-5 pt-5">
                  <span className="text-lg font-bold text-slate-900">
                    Total
                  </span>
                  <span className="text-3xl font-bold text-slate-900">
                    {productDetailes.totalCartPrice.toLocaleString()}{" "}
                    <span className="text-base font-normal text-slate-400">
                      EGP
                    </span>
                  </span>
                </div>

                <button className="cursor-pointer mt-6 w-full flex items-center justify-center gap-2 rounded-xl border border-dashed border-slate-300 py-3 text-slate-600 hover:bg-slate-50">
                  <FaTag /> Apply Promo Code
                </button>

                <Link href={`/checkout/${cartId}`}>
                  <button className="cursor-pointer mt-5 w-full flex items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white text-lg font-semibold py-4 shadow-lg">
                    <FaLock /> Secure Checkout
                  </button>
                </Link>
                <div className="mt-6 flex items-center justify-center gap-4 text-sm text-slate-500">
                  <span className="flex items-center gap-2">
                    <FaShieldHalved className="text-green-600" /> Secure Payment
                  </span>
                  <span className="h-4 w-px bg-slate-200" />
                  <span className="flex items-center gap-2">
                    <FaTruck className="text-blue-600" /> Fast Delivery
                  </span>
                </div>

                <Link
                  href="/"
                  className="mt-8 flex items-center justify-center gap-2 text-green-600 hover:text-green-700"
                >
                  <FaArrowLeft /> Continue Shopping
                </Link>
              </div>
            </aside>
          </div>
        </section>
      ) : (
        <div className="flex flex-col items-center text-center my-24 px-4">
          <div className="size-40 rounded-full bg-slate-100 text-slate-300 flex items-center justify-center text-6xl">
            <FaBoxOpen />
          </div>
          <h2 className="mt-8 text-3xl font-bold text-slate-900">
            Your cart is empty
          </h2>
          <p className="mt-3 text-lg text-slate-500">
            Looks like you haven&apos;t added anything to your cart yet.
            <br />
            Start exploring our products!
          </p>
          <Link
            href="/"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-green-600 hover:bg-green-700 text-white text-lg font-semibold px-8 py-4 shadow-lg"
          >
            Start Shopping <FaArrowRight />
          </Link>
        </div>
      )}

      {/* Remove item popup */}
      {removeTarget && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4"
          onClick={() => setremoveTarget(null)}
        >
          <div
            className="w-full max-w-md rounded-xl bg-white p-8 text-center shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mx-auto size-20 rounded-full bg-red-50 text-red-500 flex items-center justify-center text-3xl">
              <FaTrash />
            </div>
            <h3 className="mt-4 text-2xl font-bold text-slate-900">
              Remove Item?
            </h3>
            <p className="mt-2 text-slate-500">
              Remove{" "}
              <span className="font-semibold text-slate-800">
                {removeTarget.title}
              </span>{" "}
              from your cart?
            </p>
            <div className="mt-8 flex justify-center gap-3">
              <button
                onClick={() => setremoveTarget(null)}
                className="cursor-pointer rounded-xl bg-slate-100 hover:bg-slate-200 px-6 py-3 font-semibold text-slate-700"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  removeProduct(removeTarget.id, removeTarget.count);
                  setremoveTarget(null);
                }}
                className="cursor-pointer rounded-xl bg-red-500 hover:bg-red-600 px-8 py-3 font-semibold text-white"
              >
                Remove
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Clear cart popup */}
      {showClearModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4"
          onClick={() => setshowClearModal(false)}
        >
          <div
            className="w-full max-w-lg rounded-xl bg-white p-8 text-center shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mx-auto size-24 rounded-full bg-red-50 text-red-500 flex items-center justify-center text-4xl">
              <FaCartShopping />
            </div>
            <h3 className="mt-4 text-2xl font-bold text-slate-900">
              Clear Your Cart?
            </h3>
            <p className="mt-2 text-slate-500">
              All items will be removed from your cart. This action cannot be
              undone.
            </p>
            <div className="mt-8 flex justify-center gap-3">
              <button
                onClick={() => setshowClearModal(false)}
                className="cursor-pointer rounded-xl bg-slate-100 hover:bg-slate-200 px-6 py-3 font-semibold text-slate-700"
              >
                Keep Shopping
              </button>
              <button
                onClick={() => {
                  clearAllProducts();
                  setshowClearModal(false);
                }}
                className="cursor-pointer rounded-xl bg-red-500 hover:bg-red-600 px-6 py-3 font-semibold text-white shadow-lg shadow-red-200"
              >
                Yes, Clear All
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
