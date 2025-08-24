// @ts-nocheck
"use client";
import Link from "next/link";
import { useContext, useEffect, useState } from "react";
import { FaSearch, FaMapMarkerAlt } from "react-icons/fa";
import { IoCartOutline } from "react-icons/io5";
import { MdArrowDropDown } from "react-icons/md";
import AddProdbtn from "./AddProdBtn";
import { logout } from "@/actions";
import { CartContext } from "./CartContextProvider";

export default function Navbar() {
  // const { cart } = useContext(CartContext);
  const [input, setInput] = useState("");
  const [suggestions, setSuggestions] = useState([]);

  useEffect(() => {
    async function getProd() {
      const res = await fetch("https://dummyjson.com/products?limit=197");
      const data = await res.json();
      const products = data.products;

      const filtered = products.filter((item) =>
        item.title.toLowerCase().includes(input.toLowerCase())
      );
      setSuggestions(filtered.slice(0, 10));
    }

    if (input.trim()) getProd();
    else setSuggestions([]);
  }, [input]);

  return (
    <header className="bg-[#131921] text-white sticky top-0 z-50">
      <div className="flex items-center px-4 py-2 gap-4 text-sm h-[70px]">
        <Link href="/" className="flex items-center">
          <img
            src="https://pngimg.com/uploads/amazon/amazon_PNG11.png"
            alt="Amazon"
            className="h-8 w-auto object-contain"
          />
        </Link>

        <div className="hidden lg:flex flex-col items-start cursor-pointer hover:border hover:border-white p-1">
          <span className="text-xs text-gray-300">Deliver to</span>
          <span className="flex items-center font-bold">
            <FaMapMarkerAlt className="mr-1 text-lg" />
            India
          </span>
        </div>

        <div className="flex-1 relative hidden md:flex">
          <form
            action="/search"
            method="GET"
            className="flex w-full bg-white rounded overflow-hidden"
          >
            <select className="bg-gray-100 text-black text-xs px-2 outline-none border-r">
              <option>All</option>
              <option>Electronics</option>
              <option>Clothing</option>
              <option>Books</option>
            </select>

            <input
              name="item"
              type="search"
              className="flex-1 px-3 py-2 text-black outline-none"
              placeholder="Search Amazon.in"
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />

            <button
              type="submit"
              className="bg-yellow-400 px-4 flex items-center justify-center text-black"
            >
              <FaSearch />
            </button>
          </form>

          {suggestions.length > 0 && (
            <div className="absolute top-full bg-white text-black w-full mt-1 rounded shadow z-50 max-h-64 overflow-auto">
              {suggestions.map((val) => (
                <div
                  key={val.id}
                  className="px-4 py-2 hover:bg-gray-100 cursor-pointer text-sm"
                >
                  <Link
                    href={`/product/${val.id}`}
                    className="text-black no-underline decoration-0"
                  >
                    {val.title}
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="hidden lg:flex items-center gap-1 cursor-pointer hover:border hover:border-white p-1">
          🌐 EN <MdArrowDropDown onClick={logout} />
        </div>

        <Link href="/login" className="no-underline">
          <div className="flex flex-col cursor-pointer hover:border hover:border-white p-1 text-white ">
            <span className="text-xs">Hello, sign in</span>
            <span className="font-bold flex items-center">
              Account & Lists <MdArrowDropDown />
            </span>
          </div>
        </Link>

        {/* <div className="hidden lg:flex flex-col cursor-pointer hover:border hover:border-white p-1">
          <span className="text-xs">Returns</span>
          <span className="font-bold">& Orders</span>
        </div> */}
        <AddProdbtn />

        <Link
          href="/cart"
          className="relative flex items-center border border-black hover:border hover:border-white p-1"
        >
          <IoCartOutline className="text-4xl text-white" />
          <span className="absolute top-0 left-6 bg-yellow-400 text-black text-xs rounded-full px-1 font-bold">
            {/* {cart ? cart.length : "0"} */}
          </span>
        </Link>

        <Link href={"/signup"}>Signup</Link>
      </div>
    </header>
  );
}
