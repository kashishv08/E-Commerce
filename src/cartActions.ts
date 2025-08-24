//@ts-nocheck
"use server";

import { cookies } from "next/headers";
import prismaClient from "./services/prisma";
import { redirect } from "next/navigation";
import { verifyToken } from "./services/jwt";

export const addProdToCart = async (productId: string) => {
  const cookie = await cookies();
  if (!cookie.get("amazonToken")?.value) redirect("/signup");
  let data = verifyToken(cookie.get("amazonToken")?.value);
  const userId = data?.id;

  const isProdExist = await prismaClient.cart.findFirst({
    where: {
      userId: userId,
      productId: productId,
    },
  });

  if (isProdExist) {
    return {
      success: true,
      message: "already in cart",
    };
  } else {
    const newProd = await prismaClient.cart.create({
      data: {
        productId,
        userId,
        quantity: 1,
      },
    });
    return {
      success: false,
      message: "prod added to cart",
    };
  }
};

export const handleCartQuant = async (cartId, quant) => {
  const updatedProd = await prismaClient.cart.update({
    where: {
      id: cartId,
    },
    data: {
      quantity: quant,
    },
  });
  if (updatedProd) {
    return {
      success: true,
      message: "quant updated",
    };
  } else {
    return {
      success: false,
      message: ":/",
    };
  }
};

export const handleDelCart = async (cartId) => {
  await prismaClient.cart.delete({
    where: {
      id: cartId,
    },
  });
  return true;
};
