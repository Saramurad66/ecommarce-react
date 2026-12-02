"use client"
import { getLoggeUserCart } from "@/actions/cart.action";
import { Product } from "@/api/types/cart.type";
import {createContext, ReactNode, useEffect, useState} from "react";
export const CartContext = createContext({numOfCartItems : 0, setnumOfCartItems(num: number){}});
export default function CartContextProvider({children} : {children : ReactNode}){
const [numOfCartItems, setnumOfCartItems] = useState(0)
async function getUserCart(){
try{
        const res = await getLoggeUserCart();
    let sum = 0;
    res.data.products.forEach((object: Product)=> {
        sum += object.count
    })
    setnumOfCartItems(sum)
}catch(err: unknown){
if(err instanceof Error){
    
}
}
}

useEffect(()=>{
getUserCart();
},[])
    return <CartContext.Provider value={{numOfCartItems, setnumOfCartItems}}>
        {children}
    </CartContext.Provider>
}