import prismaClient from "@/services/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const data = await prismaClient.product.findMany();
  return NextResponse.json({
    success: true,
    data: data,
  });
}

export async function POST(req: NextRequest) {
  const body = await req.json();

  const obj = {
    title: body.title,
    desc: body.desc,
    price: body.price,
    category: body.category,
    image_url: body.imageUrl,
  };

  const prod = await prismaClient.product.create({
    data: obj,
  });
  return NextResponse.json({
    success: true,
    data: prod,
  });
}

export async function DELETE(req: NextRequest) {
  const body = await req.json();
  const prod = await prismaClient.product.delete({
    where: {
      id: body.id,
    },
  });
  return NextResponse.json({
    success: true,
    data: prod,
  });
}
