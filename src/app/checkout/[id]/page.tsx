"use client";

import { Input } from "@/components/ui/input";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { useForm, Controller } from "react-hook-form";

import {
  FaHome,
  FaInfo,
  FaBuilding,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaShoppingBag,
  FaCreditCard,
  FaShieldAlt,
  FaTruck,
  FaUndoAlt,
} from "react-icons/fa";

import { zodResolver } from "@hookform/resolvers/zod";

import { checkoutSchema, checkoutSchemaType } from "@/schemas/checkout.schema";
import { onlinePayment } from "@/actions/checkout.action";
import { useParams } from "next/navigation";

export default function Checkout() {
  const { id }: { id: string } = useParams();

  const form = useForm<checkoutSchemaType>({
    defaultValues: {
      details: "",
      phone: "",
      city: "",
    },
    resolver: zodResolver(checkoutSchema),
  });

  const { handleSubmit, control } = form;

  async function mySubmit(data: checkoutSchemaType) {
    console.log(data);
    const res = await onlinePayment(id, "", data);
    console.log(res);
    if (res.status === "success") {
      window.location.href = res.session.url;
    }
  }

  const iconBox =
    "flex size-10 items-center justify-center rounded-lg bg-gray-100 text-gray-500";
  const labelCls = "text-[15px] font-semibold text-slate-800";
  const inputCls =
    "h-[68px] w-full rounded-2xl border border-gray-200 bg-white pl-[72px] pr-4 text-base placeholder:text-gray-400 focus-visible:border-green-600 focus-visible:ring-green-600/20";

  return (
    <section className="min-h-screen bg-gray-50 px-5 py-10 sm:py-14">
      <div className="mx-auto grid max-w-[1250px] grid-cols-1 items-start gap-8 lg:grid-cols-[1fr_480px]">
        {/* ================= Shipping Address ================= */}
        <div className="w-full overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-lg">
          {/* Header */}
          <div className="bg-gradient-to-r from-green-600 to-green-700 px-6 py-6 text-white">
            <div className="flex items-center gap-3">
              <FaHome className="text-2xl" />
              <h3 className="text-2xl font-bold">Shipping Address</h3>
            </div>
            <p className="mt-2 text-base">Where should we deliver your order?</p>
          </div>

          <form
            id="checkout-form"
            onSubmit={handleSubmit(mySubmit)}
            className="w-full space-y-6 p-6"
          >
            {/* Info box */}
            <div className="flex items-center gap-4 rounded-2xl border border-blue-100 bg-blue-50 px-5 py-4">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-600">
                <FaInfo className="text-sm" />
              </div>
              <div>
                <p className="text-lg font-medium text-blue-900">
                  Delivery Information
                </p>
                <p className="text-sm text-blue-600">
                  Please ensure your address is accurate for smooth delivery
                </p>
              </div>
            </div>

            {/* City */}
            <Controller
              name="city"
              control={control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid} className="w-full gap-3">
                  <FieldLabel htmlFor="city" className={labelCls}>
                    City <span className="text-red-500">*</span>
                  </FieldLabel>

                  <div className="relative">
                    <div className={`${iconBox} absolute left-5 top-1/2 -translate-y-1/2`}>
                      <FaBuilding />
                    </div>
                    <Input
                      {...field}
                      id="city"
                      type="text"
                      aria-invalid={fieldState.invalid}
                      placeholder="e.g. Cairo, Alexandria, Giza"
                      className={inputCls}
                    />
                  </div>

                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            {/* Street Address (details) */}
            <Controller
              name="details"
              control={control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid} className="w-full gap-3">
                  <FieldLabel htmlFor="details" className={labelCls}>
                    Street Address <span className="text-red-500">*</span>
                  </FieldLabel>

                  <div className="relative">
                    <div className={`${iconBox} absolute left-5 top-5`}>
                      <FaMapMarkerAlt />
                    </div>
                    <textarea
                      {...field}
                      id="details"
                      rows={3}
                      aria-invalid={fieldState.invalid}
                      placeholder="Street name, building number, floor, apartment..."
                      className="min-h-[130px] w-full resize-none rounded-2xl border border-gray-200 bg-white py-5 pl-[72px] pr-4 text-base outline-none placeholder:text-gray-400 focus:border-green-600 focus:ring-2 focus:ring-green-600/20 aria-invalid:border-red-500"
                    />
                  </div>

                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            {/* Phone */}
            <Controller
              name="phone"
              control={control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid} className="w-full gap-3">
                  <FieldLabel htmlFor="phone" className={labelCls}>
                    Phone Number <span className="text-red-500">*</span>
                  </FieldLabel>

                  <div className="relative">
                    <div className={`${iconBox} absolute left-5 top-1/2 -translate-y-1/2`}>
                      <FaPhoneAlt />
                    </div>
                    <Input
                      {...field}
                      id="phone"
                      type="tel"
                      aria-invalid={fieldState.invalid}
                      placeholder="01xxxxxxxxx"
                      className={`${inputCls} pr-44`}
                    />
                    <span className="pointer-events-none absolute right-5 top-1/2 hidden -translate-y-1/2 text-sm text-gray-400 sm:block">
                      Egyptian numbers only
                    </span>
                  </div>

                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          </form>
        </div>

        {/* ================= Order Summary ================= */}
        <div className="w-full overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-lg lg:sticky lg:top-6">
          {/* Header */}
          <div className="bg-gradient-to-r from-green-600 to-green-700 px-6 py-6 text-white">
            <div className="flex items-center gap-3">
              <FaShoppingBag className="text-2xl" />
              <h3 className="text-2xl font-bold">Order Summary</h3>
            </div>
          </div>

          <div className="p-6">
            {/* Shipping + total rows (values come from your cart data) */}
            <div className="space-y-4 border-t border-gray-100 pt-5">
              <div className="flex items-center justify-between text-lg text-gray-600">
                <span className="flex items-center gap-3">
                  <FaTruck className="text-gray-400" />
                  Shipping
                </span>
                <span className="font-bold text-green-600">FREE</span>
              </div>
            </div>

            {/* Place Order */}
            <button
              type="submit"
              form="checkout-form"
              className="mt-6 flex h-[70px] w-full items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-green-600 to-green-700 text-lg font-bold text-white shadow-md transition duration-300 hover:from-green-700 hover:to-green-800"
            >
              <FaCreditCard />
              Place Order
            </button>

            {/* Trust badges */}
            <div className="mt-5 flex items-center justify-center gap-4 border-t border-gray-100 pt-4 text-sm text-gray-500">
              <span className="flex items-center gap-2">
                <FaShieldAlt className="text-green-600" /> Secure
              </span>
              <span className="h-4 w-px bg-gray-200" />
              <span className="flex items-center gap-2">
                <FaTruck className="text-blue-600" /> Fast Delivery
              </span>
              <span className="h-4 w-px bg-gray-200" />
              <span className="flex items-center gap-2">
                <FaUndoAlt className="text-orange-500" /> Easy Returns
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}