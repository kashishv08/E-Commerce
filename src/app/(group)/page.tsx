//@ts-nocheck
// "use client";
import Card from "@/components/Card";
import Navbar from "@/components/Navbar";
import Image from "next/image";
import ItemsCard from "@/components/ItemsCard";
import { Suspense, useEffect, useState } from "react";
import Footer from "@/components/Footer";
import prismaClient from "@/services/prisma";
import { cookies } from "next/headers";
import { verifyToken } from "@/services/jwt";
import { redirect } from "next/navigation";
import { addProdTodb } from "@/actions";

export default async function Home() {
  // const cookie = await cookies();
  // if (!cookie.get("amazonToken")?.value) redirect("/signup");

  // let data;
  // try {
  //   data = verifyToken(cookie.get("amazonToken")?.value);
  // } catch (err) {
  //   // redirect("/login");
  // }
  // // console.log(data);

  // const user = await prismaClient.user.findUnique({
  //   where: {
  //     id: data.id,
  //   },
  //   omit: {
  //     password: true,
  //   },
  // });

  // console.log(data);
  // console.log(user);

  return (
    <div>
      <Suspense
        fallback={
          <div className="flex justify-center items-center h-full mx-auto">
            <div className="animate-spin rounded-full h-10 w-10 border-t-4 border-b-4 border-yellow-500 mt-[15rem] mb-[10rem]"></div>
          </div>
        }
      >
        <HomePage />
      </Suspense>
    </div>
  );
}

async function HomePage() {
  // const data = await fetch("https://dummyjson.com/products?limit=197");
  // const parsedData = await data.json();
  // let prod = parsedData?.products || [];
  // console.log(prod);

  // const products = await prismaClient.product.findMany();
  // console.log(products);

  const res = await fetch("http://localhost:3000/api/products");
  const data = await res.json();
  const products = data?.data;

  return (
    <div className="flex justify-center items-center h-full">
      <ItemsCard initialProducts={products} />
    </div>
  );
}
