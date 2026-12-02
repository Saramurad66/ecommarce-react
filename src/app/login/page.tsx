
"use client";

import { Input } from "@/components/ui/input";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { useForm, Controller } from "react-hook-form";
import { FcGoogle } from "react-icons/fc";
import {
  FaFacebook,
  FaTruck,
  FaShieldAlt,
  FaHeadset,
  FaEnvelope,
  FaLock,
} from "react-icons/fa";
import NextImage from "next/image";
import loginImage from "../../assets/login.png";
import { zodResolver } from "@hookform/resolvers/zod";

import { UserLogin } from "@/actions/auth.action";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { loginSchema, LoginType } from "@/schemas/auth.schema";
import { signIn } from "next-auth/react";

export default function Login() {
  const router = useRouter();

  const form = useForm<LoginType>({
    defaultValues: {
      email: "",
      password: "",
    },
    resolver: zodResolver(loginSchema),
  });

  const { handleSubmit, control } = form;

  async function mySubmit(data: LoginType) {
    await UserLogin(data);

    const response = await signIn("credentials", {
      ...data,
      redirect: false,
      callbackUrl: "/",
    });

    if (response?.ok) {
      toast.success("Welcome Back ❤", {
        duration: 3000,
        position: "top-center",
      });

      setTimeout(() => {
        router.push("/");
      }, 3000);
    } else {
      toast.error("We Can't Login Now ❌", {
        duration: 3000,
        position: "top-center",
      });
    }
  }

  return (
    <section className="min-h-screen bg-white px-5 py-10 sm:py-14">
      <div className="mx-auto grid max-w-[1250px] grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-12">
        {/* Left Section */}
        <div className="flex flex-col items-center text-center lg:pr-5">
          {/* Cart Image */}
          <div className="relative mb-5 h-[250px] w-full max-w-[520px] overflow-hidden rounded-2xl bg-white shadow-lg sm:h-[320px]">
            <NextImage
              src={loginImage}
              alt="FreshCart Shopping Cart"
              fill
              priority
              className="object-contain"
              sizes="(max-width: 768px) 100vw, 520px"
            />
          </div>

          <h1 className="mb-4 text-2xl font-bold leading-tight text-slate-800 sm:text-3xl lg:text-[28px]">
            FreshCart - Your One-Stop Shop for Fresh Products
          </h1>

          <p className="mb-7 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
            Join thousands of happy customers who trust FreshCart for their
            daily grocery needs.
          </p>

          {/* Features */}
          <div className="flex flex-wrap items-center justify-center gap-x-7 gap-y-4">
            <div className="flex items-center gap-2 text-sm text-slate-600 sm:text-base">
              <FaTruck className="text-green-600" />
              <span>Free Delivery</span>
            </div>

            <div className="flex items-center gap-2 text-sm text-slate-600 sm:text-base">
              <FaShieldAlt className="text-green-600" />
              <span>Secure Payment</span>
            </div>

            <div className="flex items-center gap-2 text-sm text-slate-600 sm:text-base">
              <FaHeadset className="text-green-600" />
              <span>24/7 Support</span>
            </div>
          </div>
        </div>

        {/* Right Section - Register Form */}
        <div className="w-full rounded-2xl border border-gray-100 bg-white p-6 shadow-xl sm:p-9 lg:p-10">
          {/* Header */}
          <div className="mb-7 text-center">
            <h2 className="mb-3 text-3xl font-bold text-slate-800 sm:text-4xl">
              <span className="text-green-600">Fresh</span>Cart
            </h2>

            <h3 className="mb-2 text-xl font-bold text-slate-800 sm:text-2xl">
              Create Your Account
            </h3>

            <p className="text-base text-slate-600 sm:text-lg">
              Join us and start your fresh shopping experience
            </p>
          </div>

          <form onSubmit={handleSubmit(mySubmit)} className="w-full space-y-5">
            {/* Social Buttons */}
            <div className="flex flex-col gap-3">
              <button
                type="button"
                className="flex h-12 w-full items-center justify-center gap-3 rounded-lg border border-gray-200 bg-white text-base font-medium text-slate-700 transition hover:border-green-500 hover:bg-green-50"
              >
                <FcGoogle className="text-xl" />
                Continue with Google
              </button>

              <button
                type="button"
                className="flex h-12 w-full items-center justify-center gap-3 rounded-lg border border-gray-200 bg-white text-base font-medium text-slate-700 transition hover:border-green-500 hover:bg-green-50"
              >
                <FaFacebook className="text-xl text-blue-600" />
                Continue with Facebook
              </button>
            </div>

            {/* Divider */}
            <div className="flex items-center gap-4 py-1">
              <div className="h-px flex-1 bg-gray-200" />
              <span className="text-sm font-medium text-slate-500">
                OR CONTINUE WITH EMAIL
              </span>
              <div className="h-px flex-1 bg-gray-200" />
            </div>

            {/* Email */}
            <Controller
              name="email"
              control={control}
              render={({ field, fieldState }) => (
                <Field
                  data-invalid={fieldState.invalid}
                  className="w-full gap-2"
                >
                  <FieldLabel
                    htmlFor="emailInput"
                    className="text-base font-bold text-slate-800 sm:text-lg"
                  >
                    Email Address*
                  </FieldLabel>

                  <div className="relative">
                    <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

                    <Input
                      {...field}
                      id="emailInput"
                      type="email"
                      aria-invalid={fieldState.invalid}
                      placeholder="Enter your email"
                      className="h-12 w-full border-gray-200 pl-11 pr-4 text-base"
                    />
                  </div>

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
                <Field
                  data-invalid={fieldState.invalid}
                  className="w-full gap-2"
                >
                  <FieldLabel
                    htmlFor="passwordInput"
                    className="text-base font-bold text-slate-800 sm:text-lg"
                  >
                    Password*
                  </FieldLabel>

                  <div className="relative">
                    <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

                    <Input
                      {...field}
                      id="passwordInput"
                      type="password"
                      aria-invalid={fieldState.invalid}
                      placeholder="Enter your password"
                      className="h-12 w-full border-gray-200 pl-11 pr-4 text-base"
                    />
                  </div>

                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}

                  <p className="text-sm text-slate-500">
                    Must be at least 8 characters with numbers and symbols
                  </p>
                </Field>
              )}
            />

            {/* Terms Checkbox */}
            <div className="flex items-start gap-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              <input
                type="checkbox"
                id="terms"
                className="mt-1 h-4 w-4 shrink-0 accent-green-600"
              />

              <label htmlFor="terms">
                I agree to the{" "}
                <span className="cursor-pointer font-medium text-green-600">
                  Terms of Service
                </span>{" "}
                and{" "}
                <span className="cursor-pointer font-medium text-green-600">
                  Privacy Policy
                </span>
                *
              </label>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="h-12 w-full rounded-lg bg-green-600 text-base font-bold text-white shadow-md transition duration-300 hover:bg-green-700 sm:text-lg"
            >
              Sign In
            </button>

            {/* register Link */}
            <div className="border-t border-gray-100 pt-5 text-center">
              <p className="text-base text-slate-600 sm:text-lg">
                Already have an account?{" "}
                <Link
                  href="/register"
                  className="font-bold text-green-600 hover:underline"
                >
                  Create an account
                </Link>
              </p>
            </div>
          </form>

          {/* Security Info */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-3 border-t border-gray-100 pt-5 text-xs text-slate-500 sm:text-sm">
            <span>🔒 SSL Secured</span>
            <span>👥 50K+ Users</span>
            <span>★ 4.9 Rating</span>
          </div>
        </div>
      </div>
    </section>
  );
}
