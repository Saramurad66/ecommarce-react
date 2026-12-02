"use server";

import { getMyToken } from "@/utilities";
import { count } from "console";


// add to cart
export async function addToCart(productId: string) {
try {
  const token = await getMyToken();
if (!token){
  throw new Error("Please Login First....")
}
  const res = await fetch(`https://ecommerce.routemisr.com/api/v2/cart`, {
    method: "POST",
    headers: {
      token: token as string,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ productId: productId }),
  });
  const data = await res.json();
  return data;
} catch (err) {
  return err;
}
}
// get logg user cart
export async function getLoggeUserCart() {
const token = await getMyToken();
if (!token){
  throw new Error("Please Login First....")
}
  const res = await fetch(`https://ecommerce.routemisr.com/api/v2/cart`, {
    method: "GET",
    headers: {
      token: token as string,
      "Content-Type": "application/json",
    },
    
  });
  const data = await res.json();
  return data;
}
// update  product quntity
export async function updateProductQuantity(productId : string, count: number) {
const token = await getMyToken();
if (!token){
  throw new Error("Please Login First....")
}
  const res = await fetch(`https://ecommerce.routemisr.com/api/v2/cart/${productId}`, {
    method: "PUT",
    headers: {
      token: token as string,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({count: count})
  });
  const data = await res.json();
  return data;
}
// remove product from cart
export async function removeProductFromCart(productId : string) {
const token = await getMyToken();
if (!token){
  throw new Error("Please Login First....")
}
  const res = await fetch(`https://ecommerce.routemisr.com/api/v2/cart/${productId}`, {
    method: "DELETE",
    headers: {
      token: token as string,
      "Content-Type": "application/json",
    },
   
  });
  const data = await res.json();
  return data;
}


// clear cart
export async function clearAllCartProducts() {
const token = await getMyToken();
if (!token){
  throw new Error("Please Login First....")
}
  const res = await fetch(`https://ecommerce.routemisr.com/api/v2/cart`, {
    method: "DELETE",
    headers: {
      token: token as string,
      "Content-Type": "application/json",
    },
   
  });
  const data = await res.json();
  return data;
}