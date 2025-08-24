//@ts-nocheck
import prismaClient from "@/services/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const body = await req.json();
  const obj = {
    title: body.title,
    desc: body.desc,
    price: body.price,
    category: body.category,
    image_url: body.imageUrl,
  };

  const updatedProd = await prismaClient.product.update({
    where: {
      id: body.id,
    },
    data: obj,
  });

  return NextResponse.json({
    success: true,
    data: updatedProd,
  });
}
