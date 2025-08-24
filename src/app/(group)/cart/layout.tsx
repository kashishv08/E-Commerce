//@ts-nocheck
import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";
import React from "react";

export function generateMetadata() {
  return {
    title: "Cart page",
    description: "this is the cart page",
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
