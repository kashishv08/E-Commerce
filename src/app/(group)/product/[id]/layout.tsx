//@ts-nocheck
import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";
import React from "react";

export async function generateMetadata({ params }) {
  const id = params.id;
  const data = await fetch(`https://dummyjson.com/products/${id}`);
  const products = await data.json();

  return {
    title: products.id ? products.title : "not found",
    description: products?.description,
  };
}

function layout({ children }) {
  return (
    <div>
      <div className="flex">{children}</div>
    </div>
  );
}

export default layout;
