import { ProductType } from "./routemisr.type";


export interface CartData {
  cartOwner: string;
  createdAt: string;
  products: Product[];
  totalCartPrice: number;
  updatedAt: string;
  __v: number;
  _id: string;
}

export interface Product {
  count: number;
  price: number;
  _id: string;
  product: ProductType;
}