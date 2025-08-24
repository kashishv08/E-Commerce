//@ts-nocheck
import Navbar from "@/components/Navbar";
import React from "react";
// import products from "@/content/data";
import Card from "@/components/Card";
import { title } from "process";
import { notFound } from "next/navigation";
import { error } from "console";
import Error from "next/error";
import prismaClient from "@/services/prisma";

// export async function generateMetadata({ searchParams }) {
//   const item = searchParams.item || "";

//   const data = await fetch(`https://dummyjson.com/products/search?q=${item}`);
//   const newData = await data.json();
//   const result = newData?.products;
//   return {
//     title: result.total == 0 ? "not exist" : "item : " + item,
//     description: "this is search page",
//   };
// }

async function page({ searchParams }) {
  const prodItem = searchParams.item || "";
  let res = await fetch(`http://localhost:3000/api/search?item=${prodItem}`);
  let data = await res.json();
  let product = data?.data;
  console.log(product);

  // const item = searchParams.item || "";
  // let data = [];
  // try {
  //   data = await prismaClient.product.findMany({
  //     where: {
  //       title: {
  //         contains: item,
  //         mode: "insensitive",
  //       },
  //     },
  //   });
  // } catch (e) {}

  // try {
  // const data = await fetch(`https://dummyjson.com/products/search?q=${item}`);
  // const newData = await data.json();
  // let result = newData?.products;

  // if (result.length == 0) {
  //   notFound();
  // }
  // } catch (e) {
  //   error();
  // }

  // const minVal = searchParams.min || "";
  // const maxVal = searchParams.max || "";
  // const rating = searchParams.rating || 0;

  // let result = products.filter((val) => {
  //   if (val.title.toLowerCase().includes(item.toLowerCase())) {
  //     return true;
  //   }
  // });    //when static data.

  // if (minVal && maxVal) {
  //   result = result.filter((val) => {
  //     if (val.price > minVal && val.price < maxVal) {
  //       return true;
  //     }
  //   });
  // }
  // if (minVal || maxVal) {
  //   result = result.filter((val) => {
  //     if (val.price < minVal || val.price < maxVal) {
  //       return true;
  //     }
  //   });
  // }

  // if (rating) {
  //   result = result.filter((val) => {
  //     return val.rating < rating;
  //   });
  // }

  return (
    <div className="flex">
      {product.map((val, id) => {
        return (
          <div key={id}>
            <Card prod={val} />
          </div>
        );
      })}
    </div>
  );
}

export default page;
