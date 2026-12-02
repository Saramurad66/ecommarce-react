import { cache } from "react";
import {
  CategoryType,
  ProductType,
  SubCategoryType,
} from "../types/routemisr.type";

// Get All Products
export async function getAllProducts(): Promise<ProductType[] | undefined> {
  try {
    const res = await fetch("https://ecommerce.routemisr.com/api/v1/products", {
      cache: "force-cache",
    });

    const data = await res.json();
    return data.data;
  } catch (err) {
    console.log(err);
  }
}

// Get Single Product
export async function getSingleProduct(
  id: string,
): Promise<ProductType | undefined> {
  try {
    const res = await fetch(
      `https://ecommerce.routemisr.com/api/v1/products/${id}`,
    );

    const data = await res.json();
    return data.data;
  } catch (err) {
    return undefined;
  }
}

// Get All Categories
export async function getAllCategories(): Promise<CategoryType[] | undefined> {
  try {
    const res = await fetch(
      "https://ecommerce.routemisr.com/api/v1/categories",
      {
        cache: "force-cache",
      }
    );

    if (!res.ok) {
      throw new Error("Failed to fetch categories");
    }

    const data = await res.json();

    console.log("Categories Data:", data.data);

    return data.data;
  } catch (err) {
    console.log("Categories Error:", err);
    return undefined;
  }
}

// Get Single Category
export async function getSingleCategory(
  id: string,
): Promise<CategoryType | undefined> {
  try {
    const res = await fetch(
      `https://ecommerce.routemisr.com/api/v1/categories/${id}`,
      {
        cache: "force-cache",
      },
    );

    const data = await res.json();
    return data.data;
  } catch (err) {
    console.log(err);
    return undefined;
  }
}

// Get All SubCategories On Category
export async function getAllSubCategories(
  id: string,
): Promise<SubCategoryType[] | undefined> {
  try {
    const res = await fetch(
      `https://ecommerce.routemisr.com/api/v1/categories/${id}/subcategories`,
      {
        cache: "force-cache",
      },
    );

    const data = await res.json();

    return data.data;
  } catch (err) {
    console.log(err);
    return undefined;
  }
}
