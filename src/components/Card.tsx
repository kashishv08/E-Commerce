// @ts-nocheck
"use client";

import Image from "next/image";
import React from "react";
import Link from "next/link";
import AddToCartBtn from "./AddToCartBtn";
import RemoveBtn from "./RemoveBtn";
import { FaStar } from "react-icons/fa";
import { useRouter } from "next/navigation";
import { delProdFromDb } from "@/actions";
import Edit from "./Edit";

function Card({ prod, handleDelState, handleUpdateState }) {
  // const router = useRouter();

  const handleDel = async (id) => {
    handleDelState(id);

    const req = await fetch("http://localhost:3000/api/products", {
      method: "POST",
      body: JSON.stringify(id),
    });

    // try {
    //   const res = await delProdFromDb(id);
    //   if (res.success) {
    //     alert("Product deleted successfully.");
    //     // router.refresh();
    //   } else {
    //     alert("Failed to delete the product.");
    //   }
    // } catch (error) {
    //   console.error("Delete failed:", error);
    //   alert("An error during deletion");
    // }
  };

  return (
    <div className="p-2 flex flex-wrap">
      <div className="bg-white border border-gray-200 rounded-md h-[410px] flex flex-col justify-between w-[220px]">
        <Link
          href={`/product/${prod.id}`}
          className="p-1 h-64 flex justify-center items-center"
        >
          <img
            src={prod.image_url}
            alt={prod.title || "Product Image"}
            width={130}
            height={130}
            className="object-contain"
          />
        </Link>

        <div className="px-4 pb-4 flex flex-col gap-1">
          <Link
            href={`/product/${prod.id}`}
            className="text-sm font-medium text-black hover:text-yellow-500 line-clamp-2"
          >
            {prod.title}
          </Link>

          {/* Optional brand info */}
          {/* <p className="text-xs text-gray-500">{prod.brand || "Amazon Brand"}</p> */}

          {/* Optional rating */}
          {/* <div className="flex items-center gap-1 text-sm text-yellow-600">
            <FaStar size={14} />
            <span>{prod.rating}</span>
          </div> */}

          <div className="text-lg font-semibold text-black mt-1">
            ₹{prod.price}
          </div>

          <div className="flex justify-between mt-3">
            <button className="flex bg-yellow-400 hover:bg-yellow-300 text-black text-xs font-semibold py-1 px-2 rounded">
              Buy Now
            </button>
            <AddToCartBtn prod={prod} />
          </div>

          <div className="flex justify-between items-center mt-3">
            <button
              onClick={() => handleDel(prod.id)}
              className="text-xs text-red-600 hover:underline"
            >
              Delete
            </button>
            <Edit
              prod={prod}
              id={prod.id}
              handleUpdateState={handleUpdateState}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Card;
