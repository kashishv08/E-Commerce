//@ts-nocheck
import AddToCartBtn from "@/components/AddToCartBtn";
import Card from "@/components/Card";
import ItemsCard from "@/components/ItemsCard";
import products from "@/content/data";
import prismaClient from "@/services/prisma";
import Image from "next/image";
import { notFound } from "next/navigation";
import React from "react";

async function page({ params }) {
  const id = params.id;

  const res = await fetch(`http://localhost:3000/api/products/${id}`);
  const data = await res.json();
  const products = data?.data;

  // const products = await prismaClient.product.findUnique({
  //   where: {
  //     id: id,
  //   },
  // });
  // const data = await fetch(`https://dummyjson.com/products/${id}`);
  // const products = await data.json();

  // if (!products.id) {
  //   notFound();
  // }

  return (
    <div className="flex flex-col md:flex-row p-6 gap-10 bg-gray-100">
      <div className="w-full md:w-[35%] bg-white p-6 rounded shadow">
        <Image
          src={products?.image_url}
          alt={products.title}
          width={500}
          height={500}
          className="object-contain w-full h-[400px] rounded"
        />
      </div>

      {/* Right: Details */}
      <div className="w-full md:w-[60%] flex flex-col gap-6">
        <div className="bg-white p-4 rounded shadow">
          <h1 className="text-2xl font-semibold mb-2">{products.title}</h1>
          <p className="text-sm text-gray-600 mb-2">{products.brand}</p>
          <div className="flex items-center gap-2 mb-3">
            <span className="text-yellow-500 font-bold">
              ⭐{products.rating}
            </span>
          </div>
          <p className="text-md text-gray-700">{products.description}</p>

          <div className="">
            <div className="text-3xl font-semibold">₹{products.price}</div>

            <div className="flex gap-4 mt-4">
              <AddToCartBtn prod={products} />
              <button className="bg-yellow-400 hover:bg-yellow-300 px-4 py-2 rounded font-semibold text-black">
                Buy Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default page;
