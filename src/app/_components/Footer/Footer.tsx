import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaTruck,
  FaUndoAlt,
  FaShieldAlt,
  FaHeadset,
} from "react-icons/fa";

import { MdEmail } from "react-icons/md";
import { SiVisa, SiMastercard, SiPaypal } from "react-icons/si";

export default function Footer() {
  return (
    <footer className="bg-gray-950 px-4 pt-14 text-white">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-6">
        <div className="sm:col-span-2 lg:col-span-2">
          <h2 className="mb-5 text-3xl font-bold">
            Fresh<span className="text-green-500">Cart</span>
          </h2>

          <p className="mb-6 max-w-sm text-sm leading-7 text-gray-400">
            FreshCart is your one-stop destination for quality products. From
            fashion to electronics, we bring you the best brands at competitive
            prices with a seamless shopping experience.
          </p>

          <div className="mb-4 flex flex-col gap-4 text-sm text-gray-400">
            <div className="flex items-center gap-3">
              <FaPhoneAlt className="text-green-500" size={15} />
              <span>+1 (800) 123-4567</span>
            </div>

            <div className="flex items-center gap-3">
              <MdEmail className="text-green-500" size={18} />
              <span>support@freshcart.com</span>
            </div>

            <div className="flex items-center gap-3">
              <FaMapMarkerAlt className="text-green-500" size={16} />
              <span>123 Commerce Street, New York, NY 10001</span>
            </div>
          </div>

          <div className="mt-6 flex gap-3 p-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-800 text-gray-300 transition hover:bg-green-600 hover:text-white">
              <FaFacebookF size={17} />
            </div>

            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-800 text-gray-300 transition hover:bg-green-600 hover:text-white">
              <FaInstagram size={17} />
            </div>

            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-800 text-gray-300 transition hover:bg-green-600 hover:text-white">
              <FaTwitter size={17} />
            </div>
          </div>
        </div>

        <div>
          <h3 className="mb-5 text-lg font-semibold">Shop</h3>

          <ul className="space-y-3 text-sm text-gray-400">
            <li>All Products</li>
            <li>Categories</li>
            <li>Brands</li>
            <li>Electronics</li>
            <li>Men's Fashion</li>
            <li>Women's Fashion</li>
          </ul>
        </div>

        <div>
          <h3 className="mb-5 text-lg font-semibold">Account</h3>

          <ul className="space-y-3 text-sm text-gray-400">
            <li>My Account</li>
            <li>Order History</li>
            <li>Wishlist</li>
            <li>Shopping Cart</li>
            <li>Sign In</li>
            <li>Create Account</li>
          </ul>
        </div>

        <div>
          <h3 className="mb-5 text-lg font-semibold">Support</h3>

          <ul className="space-y-3 text-sm text-gray-400">
            <li>Contact Us</li>
            <li>Help Center</li>
            <li>Shipping Info</li>
            <li>Returns & Refunds</li>
            <li>Track Order</li>
          </ul>
        </div>

        <div>
          <h3 className="mb-5 text-lg font-semibold">Legal</h3>

          <ul className="space-y-3 text-sm text-gray-400">
            <li>Privacy Policy</li>
            <li>Terms of Service</li>
            <li>Cookie Policy</li>
          </ul>
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 border-t border-gray-800 py-7 md:flex-row">
        <p className="text-center text-xs text-gray-500">
          © 2026 FreshCart. All rights reserved.
        </p>

        <div className="flex items-center gap-4 text-2xl">
          <SiVisa className="text-blue-400" />
          <SiMastercard className="text-orange-500" />
          <SiPaypal className="text-blue-400" />
        </div>
      </div>
    </footer>
  );
}
