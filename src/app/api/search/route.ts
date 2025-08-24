import prismaClient from "@/services/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const url = req.url;
  const urlObj = new URL(url);
  const item = urlObj.searchParams.get("item") || "";

  if (!item) {
    return NextResponse.json({
      success: false,
      data: [],
      message: "no query data :/",
    });
  }

  const prod = await prismaClient.product.findMany({
    where: {
      title: {
        contains: item,
        mode: "insensitive",
      },
    },
  });

  return NextResponse.json({
    success: true,
    data: prod,
  });
}
