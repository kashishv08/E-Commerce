import prismaClient from "@/services/prisma";
import { NextRequest, NextResponse } from "next/server";
import React from "react";

export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const id = params.id;
  if (!id) {
    return NextResponse.json({
      success: false,
      data: [],
      message: "id not found",
    });
  }
  const prod = await prismaClient.product.findUnique({
    where: {
      id: id,
    },
  });

  return NextResponse.json({
    success: true,
    data: prod,
  });
}
