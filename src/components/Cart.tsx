//@ts-nocheck
"use client";
import { handleCartQuant, handleDelCart } from "@/cartActions";
import prismaClient from "@/services/prisma";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useContext, useState } from "react";
import { MdDeleteOutline } from "react-icons/md";
import { CartContext } from "./CartContextProvider";

function Cart({ prod }) {
  //prod-> {product, productId, userId, id , quantity}

  // const router = useRouter();
  const { cart, setCart } = useContext(CartContext);

  const handleQuant = async (cartId, quant) => {
    const cartProd = cart.map((val) => {
      if (val.id == cartId) {
        return {
          ...val,
          quantity: quant,
        };
      }
      return val;
    });
    setCart(cartProd);

    const res = await handleCartQuant(cartId, quant);
    if (res.success) {
      //   alert(res.message);
      // router.refresh();
    } else {
      alert(res.message);
    }
  };

  const handleRemove = async (cartId) => {
    const updatedCart = cart.filter((val) => {
      return val.id != cartId;
    });
    setCart(updatedCart);

    const res = await handleDelCart(cartId);
    if (res) {
      alert("prod deleted");
      // router.refresh();
    }
  };
  return (
    <div className="bg-white p-4 rounded-md mb-4 flex gap-4 items-start border">
      <div className="w-32 h-32">
        <Image
          src={prod.product.image_url}
          alt={prod.product.title}
          width={128}
          height={128}
          className="object-contain w-full h-full"
        />
      </div>

      <div className="flex-1 flex flex-col justify-between">
        <Link href={`/product/${prod.productId}`} className="no-underline">
          <h4 className="text-md font-semibold text-black">
            {prod.product.title}
          </h4>
        </Link>

        <div className="mt-3">
          <div className="text-lg font-semibold">₹{prod.product.price}</div>

          <div className="flex mt-3 justify-between items-center">
            <div className="flex items-center border-4 rounded-full px-3 py-1 border-yellow-400">
              <button
                onClick={() => handleQuant(prod.id, prod.quantity - 1)}
                disabled={prod.quantity <= 1}
                className="text-lg px-2"
              >
                {prod.quantity == 1 ? (
                  <MdDeleteOutline onClick={() => handleRemove(prod.id)} />
                ) : (
                  <span className="text-black">-</span>
                )}
              </button>
              <span className="px-2">{prod.quantity}</span>
              <button
                onClick={() => handleQuant(prod.id, prod.quantity + 1)}
                className="text-lg px-2"
              >
                +
              </button>
            </div>

            <button
              className="text-sm hover:underline"
              onClick={() => handleRemove(prod.id)}
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Cart;
