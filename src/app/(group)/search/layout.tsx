//@ts-nocheck
import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";
import React from "react";

function layout({ children }) {
  return (
    <div className="flex">
      <Sidebar></Sidebar>
      {children}
    </div>
  );
}

export default layout;
