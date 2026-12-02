"use client";

import { CartContext } from "@/context/CartContext";
import { useSession, signOut } from "next-auth/react";
import Link from "next/link";
import { useContext, useState } from "react";
import {
  FiChevronDown,
  FiHeart,
  FiMail,
  FiMenu,
  FiPhone,
  FiSearch,
  FiShoppingCart,
  FiUser,
  FiX,
} from "react-icons/fi";
import { HiOutlineGift } from "react-icons/hi";
import { MdOutlineLocalShipping, MdOutlineSupportAgent } from "react-icons/md";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Shop", href: "/shop" },
  {
    name: "Categories",
    href: "/categories",
    hasDropdown: true,
    dropdown: [
      { name: "All Categories", href: "/categories" },
      { name: "Women's Fashion", href: "/categories/women" },
      { name: "Men's Fashion", href: "/categories/men" },
      { name: "Electronics", href: "/categories/electronics" },
    ],
  },
  { name: "Brands", href: "/brands" },
];

export default function NavbarDesign() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { data: session, status } = useSession();
  const { numOfCartItems, setnumOfCartItems } = useContext(CartContext);

  const handleSignOut = async () => {
    setIsMenuOpen(false);
    await signOut({ callbackUrl: "/login" });
  };

  return (
    <>
      <header className="sticky top-0 left-0 w-full z-50 bg-white border-b border-gray-100 shadow-sm">
        {/* Top Bar */}
        <div className="w-full bg-white border-b border-gray-100 text-sm hidden lg:block">
          <div className="w-full px-5 lg:px-6 xl:px-8">
            <div className="flex items-center justify-between min-h-10 gap-4">
              <div className="flex items-center gap-6 text-gray-600 shrink-0">
                <div className="flex items-center gap-1.5">
                  <MdOutlineLocalShipping className="text-green-600 text-base" />
                  <span>Free Shipping on Orders 500 EGP</span>
                </div>

                <div className="flex items-center gap-1.5">
                  <HiOutlineGift className="text-green-600 text-base" />
                  <span>New Arrivals Daily</span>
                </div>
              </div>

              <div className="flex items-center gap-5 text-gray-600 shrink-0">
                <a
                  href="tel:+18001234567"
                  className="flex items-center gap-1.5 hover:text-green-600 transition"
                >
                  <FiPhone className="text-sm" />
                  <span>+1 (800) 123-4567</span>
                </a>

                <a
                  href="mailto:support@freshcart.com"
                  className="flex items-center gap-1.5 hover:text-green-600 transition"
                >
                  <FiMail className="text-sm" />
                  <span>support@freshcart.com</span>
                </a>

                <div className="flex items-center gap-3 border-l border-gray-200 pl-5">
                  {status === "loading" ? null : status === "authenticated" ? (
                    <>
                      <div className="flex items-center gap-2">
                        <FiUser className="text-sm" />
                        <span>{session?.user?.name || "User"}</span>
                      </div>

                      <button
                        onClick={handleSignOut}
                        className="flex items-center gap-2 hover:text-green-600 transition"
                      >
                        <span>Sign Out</span>
                      </button>
                    </>
                  ) : (
                    <>
                      <Link
                        href="/login"
                        className="flex items-center gap-1 hover:text-green-600 transition"
                      >
                        <FiUser className="text-sm" />
                        <span>Sign In</span>
                      </Link>

                      <Link
                        href="/register"
                        className="flex items-center gap-1 hover:text-green-600 transition"
                      >
                        <FiUser className="text-sm" />
                        <span>Sign Up</span>
                      </Link>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Navbar */}
        <div className="w-full px-4 sm:px-5 lg:px-6 xl:px-8">
          <div className="flex items-center justify-between min-h-[88px] gap-5">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 shrink-0">
              <div className="w-9 h-9 bg-white rounded-md flex items-center justify-center">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  className="w-9 h-9 text-green-600"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M6 6h15l-1.5 9h-13z" />
                  <circle cx="9" cy="20" r="1.5" fill="currentColor" />
                  <circle cx="18" cy="20" r="1.5" fill="currentColor" />
                  <path d="M6 6L5 3H2" />
                </svg>
              </div>

              <span className="text-2xl lg:text-[30px] font-bold text-gray-900 tracking-tight">
                FreshCart
              </span>
            </Link>

            {/* Desktop Search */}
            <div className="hidden lg:flex flex-1 min-w-[150px] max-w-[720px] mx-2">
              <div className="relative w-full">
                <input
                  type="text"
                  placeholder="Search for products, brands and more..."
                  className="w-full h-14 pl-6 pr-14 rounded-full border border-gray-200 bg-gray-50 text-base text-gray-700 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500/30 focus:border-green-500 transition"
                />

                <button className="absolute right-1.5 top-1/2 -translate-y-1/2 w-11 h-11 bg-green-600 hover:bg-green-700 text-white rounded-full flex items-center justify-center transition">
                  <FiSearch className="text-lg" />
                </button>
              </div>
            </div>

            {/* Navigation Links */}
            <nav className="hidden lg:flex items-center gap-1 shrink-0">
              {navLinks.map((link) => (
                <div key={link.name} className="relative group">
                  <Link
                    href={link.href}
                    className="flex items-center gap-1 px-3 py-2 text-base font-medium text-gray-700 hover:text-green-600 transition whitespace-nowrap"
                  >
                    {link.name}

                    {link.hasDropdown && (
                      <FiChevronDown className="text-xs opacity-70 group-hover:rotate-180 transition-transform" />
                    )}
                  </Link>

                  {link.hasDropdown && (
                    <div className="absolute top-full left-0 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                      <div className="bg-white rounded-lg shadow-lg border border-gray-100 py-2 min-w-[180px]">
                        {link.dropdown?.map((item) => (
                          <Link
                            key={item.name}
                            href={item.href}
                            className="block px-4 py-2 text-sm text-gray-600 hover:bg-green-50 hover:text-green-600 transition"
                          >
                            {item.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-2 shrink-0">
              {/* Support */}
              <div className="hidden xl:flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-50 text-green-700">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                  <MdOutlineSupportAgent className="text-green-600 text-xl" />
                </div>

                <div className="leading-tight whitespace-nowrap">
                  <p className="text-sm font-semibold">Support</p>
                  <p className="text-xs text-green-600">24/7 Help</p>
                </div>
              </div>

              {/* Wishlist */}
              <Link
                href="/wishlist"
                className="relative p-2.5 text-gray-600 hover:text-green-600 transition"
              >
                <FiHeart className="text-2xl" />
              </Link>

              {/* Cart */}
              <Link
                href="/cart"
                className="relative p-2.5 text-gray-600 hover:text-green-600 transition"
              >
                <FiShoppingCart className="text-2xl" />
                {numOfCartItems !== 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-green-600 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                    {numOfCartItems}
                  </span>
                )}
              </Link>

              {/* Account / Sign In */}
              {status === "loading" ? null : status === "authenticated" ? (
                <Link
                  href="/profile"
                  className="hidden sm:flex items-center justify-center p-2.5 text-gray-600 hover:text-green-600 transition"
                  aria-label="Account"
                >
                  <FiUser className="text-2xl" />
                </Link>
              ) : (
                <Link
                  href="/login"
                  className="hidden sm:flex items-center gap-2 ml-1 px-6 py-3 bg-green-600 hover:bg-green-700 text-white text-base font-semibold rounded-full transition whitespace-nowrap"
                >
                  <FiUser className="text-base" />
                  <span>Sign In</span>
                </Link>
              )}

              {/* Hamburger */}
              <button
                onClick={() => setIsMenuOpen(true)}
                className="lg:hidden p-2 ml-1 w-10 h-10 bg-green-600 hover:bg-green-700 text-white rounded-full flex items-center justify-center transition"
                aria-label="Open menu"
              >
                <FiMenu className="text-xl" />
              </button>
            </div>
          </div>

          {/* Mobile Search */}
          <div className="lg:hidden pb-3">
            <div className="relative">
              <input
                type="text"
                placeholder="Search for products, brands and more..."
                className="w-full h-10 pl-4 pr-11 rounded-full border border-gray-200 bg-gray-50 text-sm text-gray-700 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500/30 focus:border-green-500"
              />

              <button className="absolute right-1 top-1/2 -translate-y-1/2 w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center">
                <FiSearch className="text-sm" />
              </button>
            </div>
          </div>
        </div>

        {/* Overlay */}
        <div
          onClick={() => setIsMenuOpen(false)}
          className={`fixed inset-0 z-[60] bg-black/50 transition-opacity duration-300 ${
            isMenuOpen
              ? "opacity-100 visible"
              : "opacity-0 invisible pointer-events-none"
          }`}
        />

        {/* Side Menu */}
        <aside
          className={`fixed top-0 right-0 z-[70] h-screen w-[400px] max-w-[85vw] bg-white shadow-2xl transition-transform duration-300 ease-in-out ${
            isMenuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          {/* Menu Header */}
          <div className="flex items-center justify-between px-5 h-[73px] border-b border-gray-100">
            <Link
              href="/"
              onClick={() => setIsMenuOpen(false)}
              className="flex items-center gap-2"
            >
              <div className="w-9 h-9 flex items-center justify-center">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  className="w-9 h-9 text-green-600"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M6 6h15l-1.5 9h-13z" />
                  <circle cx="9" cy="20" r="1.5" fill="currentColor" />
                  <circle cx="18" cy="20" r="1.5" fill="currentColor" />
                  <path d="M6 6L5 3H2" />
                </svg>
              </div>

              <span className="text-[28px] font-bold text-gray-800 tracking-tight">
                FreshCart
              </span>
            </Link>

            <button
              onClick={() => setIsMenuOpen(false)}
              className="w-11 h-11 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600 flex items-center justify-center transition"
              aria-label="Close menu"
            >
              <FiX className="text-2xl" />
            </button>
          </div>

          {/* Search */}
          <div className="px-5 py-5 border-b border-gray-100">
            <div className="relative">
              <input
                type="text"
                placeholder="Search products..."
                className="w-full h-[58px] pl-5 pr-14 rounded-2xl border border-gray-200 bg-gray-50 text-base text-gray-700 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500/30 focus:border-green-500"
              />

              <button className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 bg-green-600 hover:bg-green-700 text-white rounded-xl flex items-center justify-center transition">
                <FiSearch className="text-lg" />
              </button>
            </div>
          </div>

          {/* Menu Content */}
          <div className="h-[calc(100vh-172px)] overflow-y-auto px-5 py-5">
            {/* Navigation Links */}
            <nav className="flex flex-col pb-5 border-b border-gray-100">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="flex items-center py-[18px] px-5 text-xl font-medium text-gray-700 hover:text-green-600 transition"
                >
                  {link.name}
                </Link>
              ))}
            </nav>

            {/* Wishlist */}
            <Link
              href="/wishlist"
              onClick={() => setIsMenuOpen(false)}
              className="flex items-center gap-4 px-5 py-7 border-b border-gray-100 text-gray-600 hover:text-green-600 transition"
            >
              <span className="w-12 h-12 rounded-full bg-red-50 flex items-center justify-center">
                <FiHeart className="text-2xl text-red-500" />
              </span>
              <span className="text-xl font-medium">Wishlist</span>
            </Link>

            {/* Cart */}
            <Link
              href="/cart"
              onClick={() => setIsMenuOpen(false)}
              className="flex items-center gap-4 px-5 py-7 border-b border-gray-100 text-gray-600 hover:text-green-600 transition"
            >
              <span className="w-12 h-12 rounded-full bg-green-50 flex items-center justify-center">
                <FiShoppingCart className="text-2xl text-green-600" />
              </span>

              <span className="text-xl font-medium">Cart</span>

              <span className="ml-auto w-8 h-8 bg-green-600 text-white text-sm font-bold rounded-full flex items-center justify-center">
                1
              </span>
            </Link>

            {/* Authentication */}
            {status === "loading" ? null : status === "authenticated" ? (
              <div className="mt-7">
                <div className="mb-4 flex items-center gap-3 px-5">
                  <FiUser className="text-xl text-green-600" />
                  <span className="text-lg font-medium text-gray-700">
                    {session?.user?.name || "User"}
                  </span>
                </div>

                <button
                  onClick={handleSignOut}
                  className="w-full flex items-center justify-center py-4 rounded-2xl bg-green-600 hover:bg-green-700 text-white text-lg font-semibold transition"
                >
                  Sign Out
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-4 mt-7">
                <Link
                  href="/login"
                  onClick={() => setIsMenuOpen(false)}
                  className="flex items-center justify-center py-4 rounded-2xl bg-green-600 hover:bg-green-700 text-white text-lg font-semibold transition"
                >
                  Sign In
                </Link>

                <Link
                  href="/register"
                  onClick={() => setIsMenuOpen(false)}
                  className="flex items-center justify-center py-4 rounded-2xl border-2 border-green-600 text-green-600 hover:bg-green-50 text-lg font-semibold transition"
                >
                  Sign Up
                </Link>
              </div>
            )}

            {/* Support */}
            <div className="mt-7 p-5 rounded-2xl border border-gray-100 bg-gray-50 flex items-center gap-4">
              <span className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center shrink-0">
                <MdOutlineSupportAgent className="text-2xl text-green-600" />
              </span>

              <div>
                <p className="text-base font-semibold text-gray-700">
                  Need Help?
                </p>
                <a
                  href="mailto:support@freshcart.com"
                  className="text-base font-medium text-green-600 hover:underline"
                >
                  Contact Support
                </a>
              </div>
            </div>
          </div>
        </aside>
      </header>
    </>
  );
}
