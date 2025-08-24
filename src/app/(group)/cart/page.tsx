// @ts-nocheck
"use client";
// "use server";
import Cart from "@/components/Cart";
import { CartContext } from "@/components/CartContextProvider";
import { verifyToken } from "@/services/jwt";
import prismaClient from "@/services/prisma";
import { cookies } from "next/headers";
import Image from "next/image";
import Link from "next/link";
import { useContext } from "react";
// import React, { useEffect, useState } from "react";
import { MdDeleteOutline } from "react-icons/md";

function Page() {
  let { cart } = useContext(CartContext);
  console.log(cart);

  // const cookie = await cookies();
  // const token = cookie.get("amazonToken")?.value;
  // const user = verifyToken(token);
  // const userId = user?.id;

  // await prismaClient.cart.findMany({
  //   where: {
  //     userId,
  //   },
  //   include: {
  //     product: true,
  //   },
  // });
  // console.log(cart);

  // useEffect(() => {
  //   let storedItems = localStorage.getItem("cartProd");
  //   storedItems = storedItems ? JSON.parse(storedItems) : [];
  //   setCart(storedItems);
  // }, []);

  // const handleQuant = (prodId, quant) => {
  //   const changedCart = cart.map((val) => {
  //     return val.id == prodId ? { ...val, quantity: quant } : val;
  //   });

  //   localStorage.setItem("cartProd", JSON.stringify(changedCart));
  //   setCart(changedCart);
  // };

  // let handleRemove = (prodId) => {
  //   const updatedProd = cart.filter((item) => item.id != prodId);
  //   localStorage.setItem("cartProd", JSON.stringify(updatedProd));
  //   setCart(updatedProd);
  // };

  let totalPrice = 0;
  cart?.forEach((ele) => {
    totalPrice += ele.product?.price * ele.quantity;
  });

  return (
    <div className="bg-gray-100 min-h-screen p-6 w-full">
      {cart.length !== 0 ? (
        <>
          <h1 className="text-2xl font-semibold mb-4">Shopping Cart</h1>

          <div className="flex w-full justify-around gap-8">
            <div className="w-[60%]">
              {cart.map((prod, idx) => (
                <Cart prod={prod} key={idx} />
              ))}

              <div className="text-right mt-4 text-md font-semibold">
                Subtotal ({cart.length} items): ₹{totalPrice}
              </div>
            </div>

            <div className="w-[320px] sticky top-10 self-start">
              <div className="bg-white p-4 rounded-md border">
                <p className="font-semibold text-md">
                  Subtotal ({cart.length} items): ₹{totalPrice}
                </p>

                <button className="w-full mt-4 bg-yellow-400 hover:bg-yellow-300 text-black font-bold py-2 rounded">
                  Proceed to Buy
                </button>
              </div>
            </div>
          </div>
        </>
      ) : (
        <h1 className="text-center text-2xl font-semibold">Cart is Empty</h1>
      )}
    </div>
  );
}

export default Page;
