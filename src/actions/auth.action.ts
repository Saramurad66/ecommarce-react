"use server";

import { LoginType, RegisterSchemaType } from "@/schemas/auth.schema";
import { cookies } from "next/headers";

// Register Action
export async function UserRegister(data: RegisterSchemaType) {
  try {
    const res = await fetch(
      "https://ecommerce.routemisr.com/api/v1/auth/signup",
      {
        method: "POST",
        body: JSON.stringify(data),
        headers: {
          "Content-Type": "application/json",
        },
      },
    );

    const result = await res.json();

    console.log("API Result:", result);

    return res.ok;
  } catch (err) {
    console.log("Register Error:", err);
    return false;
  }
}

// Login Action
export async function UserLogin(data: LoginType) {
 
}