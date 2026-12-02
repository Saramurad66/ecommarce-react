"use client";

import { Input } from "@/components/ui/input";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { useForm, Controller } from "react-hook-form";
import { FcGoogle } from "react-icons/fc";
import { FaFacebook } from "react-icons/fa";
import Image from "next/image";
import Sarah from "../../assets/sarah.png";
import { zodResolver } from "@hookform/resolvers/zod";
import { myRegisterSchema, RegisterSchemaType } from "@/schemas/auth.schema";
import { UserRegister } from "@/actions/auth.action";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function Register() {
  const router = useRouter();
  const form = useForm<RegisterSchemaType>({
    defaultValues: {
      name: "",
      email: "",
      password: "",
      rePassword: "",
      phone: "",
    },
    resolver: zodResolver(myRegisterSchema),
  });

  const { handleSubmit, control } = form;

  async function mySubmit(data: RegisterSchemaType) {
    // call api
    const isRegisterSuccess = await UserRegister(data);
    if (isRegisterSuccess) {
      toast.success("You Registerd Successfully ✔", {
        duration: 3000,
        position: "top-center",
      });
      setTimeout(() => {
        router.push("/login");
      }, 3000);
    } else {
      toast.error("We Can't Register Now ❌", {
        duration: 3000,
        position: "top-center",
      });
    }
  }

  return (
    <section className="min-h-screen bg-white py-12 px-5">
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-stretch">
        {/* Left Section */}
        <div className="pt-5">
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-700 mb-4">
            Welcome to <span className="text-green-600">FreshCart</span>
          </h1>

          <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-9 max-w-xl">
            Join thousands of happy customers who enjoy fresh groceries
            delivered right to their doorstep.
          </p>

          {/* Features */}
          <div className="space-y-7 mb-9">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-green-100 text-green-600 flex items-center justify-center text-2xl shrink-0">
                ★
              </div>

              <div>
                <h3 className="font-semibold text-slate-700 text-base">
                  Premium Quality
                </h3>

                <p className="text-sm sm:text-base text-slate-500 mt-1">
                  Premium quality products sourced from trusted suppliers.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-green-100 text-green-600 flex items-center justify-center text-xl shrink-0">
                🚚
              </div>

              <div>
                <h3 className="font-semibold text-slate-700 text-base">
                  Fast Delivery
                </h3>

                <p className="text-sm sm:text-base text-slate-500 mt-1">
                  Same-day delivery available in most areas
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-green-100 text-green-600 flex items-center justify-center text-xl shrink-0">
                🛡
              </div>

              <div>
                <h3 className="font-semibold text-slate-700 text-base">
                  Secure Shopping
                </h3>

                <p className="text-sm sm:text-base text-slate-500 mt-1">
                  Your data and payments are completely secure
                </p>
              </div>
            </div>
          </div>

          {/* Testimonial */}
          <div className="border border-gray-100 rounded-xl p-5 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <Image
                src={Sarah}
                alt="Sarah Johnson"
                width={48}
                height={48}
                className="w-12 h-12 rounded-full object-cover"
              />

              <div>
                <p className="text-sm font-semibold text-slate-700">
                  Sarah Johnson
                </p>

                <p className="text-yellow-400 text-xl leading-6">★★★★★</p>
              </div>
            </div>

            <p className="text-sm sm:text-base italic text-slate-600 leading-relaxed">
              "FreshCart has transformed my shopping experience. The quality of
              the products is outstanding, and the delivery is always on time.
              Highly recommend!"
            </p>
          </div>
        </div>

        {/* Right Section - Register Form */}
        <div className="w-full bg-white rounded-2xl shadow-lg border border-gray-100 p-7 sm:p-9">
          <div className="text-center mb-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-700 mb-2">
              Create Your Account
            </h2>

            <p className="text-sm sm:text-base text-slate-500">
              Start your fresh journey with us today
            </p>
          </div>

          <form onSubmit={handleSubmit(mySubmit)} className="space-y-6 w-full">
            {/* Social Buttons */}
            <div className="grid grid-cols-2 gap-4 w-full">
              <button
                type="button"
                className="flex h-14 items-center justify-center gap-3 rounded-lg border border-gray-200 bg-white px-4 text-base font-semibold text-slate-700 shadow-sm transition-all duration-300 hover:border-green-500 hover:bg-green-50"
              >
                <FcGoogle className="text-2xl shrink-0" />
                Google
              </button>

              <button
                type="button"
                className="flex h-14 items-center justify-center gap-3 rounded-lg border border-gray-200 bg-white px-4 text-base font-semibold text-slate-700 shadow-sm transition-all duration-300 hover:border-green-500 hover:bg-green-50"
              >
                <FaFacebook className="text-2xl text-blue-600 shrink-0" />
                Facebook
              </button>
            </div>

            {/* Divider */}
            <div className="flex items-center gap-4">
              <div className="h-px bg-gray-200 flex-1" />

              <span className="text-sm text-slate-500">or</span>

              <div className="h-px bg-gray-200 flex-1" />
            </div>

            {/* Name */}
            <Controller
              name="name"
              control={control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid} className="w-full">
                  <FieldLabel
                    htmlFor="nameInput"
                    className="text-lg font-bold text-slate-800"
                  >
                    Name*
                  </FieldLabel>

                  <Input
                    {...field}
                    id="nameInput"
                    aria-invalid={fieldState.invalid}
                    placeholder="Ali"
                    autoComplete="off"
                    className="w-full h-11 text-sm sm:text-base border-gray-200"
                  />

                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            {/* Email */}
            <Controller
              name="email"
              control={control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid} className="w-full">
                  <FieldLabel
                    htmlFor="emailInput"
                    className="text-lg font-bold text-slate-800"
                  >
                    Email*
                  </FieldLabel>

                  <Input
                    {...field}
                    id="emailInput"
                    type="email"
                    aria-invalid={fieldState.invalid}
                    placeholder="ali@example.com"
                    className="w-full h-11 text-sm sm:text-base border-gray-200"
                  />

                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            {/* Password */}
            <Controller
              name="password"
              control={control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid} className="w-full">
                  <FieldLabel
                    htmlFor="passwordInput"
                    className="text-lg font-bold text-slate-800"
                  >
                    Password*
                  </FieldLabel>

                  <Input
                    {...field}
                    id="passwordInput"
                    type="password"
                    aria-invalid={fieldState.invalid}
                    placeholder="create a strong password"
                    className="w-full h-11 text-sm sm:text-base border-gray-200"
                  />

                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}

                  {/* Password Strength */}
                  <div className="flex items-center gap-2 mt-1">
                    <div className="h-1 bg-gray-200 flex-1 rounded-full" />

                    <span className="text-xs text-slate-600">Weak</span>
                  </div>

                  <p className="text-xs text-slate-500">
                    Must be at least 8 characters with numbers and symbols
                  </p>
                </Field>
              )}
            />

            {/* Confirm Password */}
            <Controller
              name="rePassword"
              control={control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid} className="w-full">
                  <FieldLabel
                    htmlFor="rePasswordInput"
                    className="text-lg font-bold text-slate-800"
                  >
                    Confirm Password*
                  </FieldLabel>

                  <Input
                    {...field}
                    id="rePasswordInput"
                    type="password"
                    aria-invalid={fieldState.invalid}
                    placeholder="confirm your password"
                    className="w-full h-11 text-sm sm:text-base border-gray-200"
                  />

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
                <Field data-invalid={fieldState.invalid} className="w-full">
                  <FieldLabel
                    htmlFor="phoneInput"
                    className="text-lg font-bold text-slate-800"
                  >
                    Phone Number*
                  </FieldLabel>

                  <Input
                    {...field}
                    id="phoneInput"
                    type="tel"
                    aria-invalid={fieldState.invalid}
                    placeholder="+1 234 567 8900"
                    className="w-full h-11 text-sm sm:text-base border-gray-200"
                  />

                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            {/* Terms Checkbox */}
            <div className="flex items-start gap-3 text-sm text-slate-600">
              <input
                type="checkbox"
                id="terms"
                className="accent-green-600 w-4 h-4 mt-0.5 shrink-0"
              />

              <label htmlFor="terms">
                I agree to the{" "}
                <span className="text-green-600 cursor-pointer">
                  Terms of Service
                </span>{" "}
                and{" "}
                <span className="text-green-600 cursor-pointer">
                  Privacy Policy
                </span>{" "}
                *
              </label>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full h-11 bg-green-600 hover:bg-green-700 text-white rounded-lg text-base font-bold transition duration-300"
            >
              ♟ Create My Account
            </button>

            {/* Login */}
            <div className="border-t border-gray-100 pt-6 text-center">
              <p>
                Already have an account?{" "}
                <Link
                  href="/login"
                  className="text-green-600 font-bold  hover:underline"
                >
                  Sign in
                </Link>
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
