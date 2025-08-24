//@ts-nocheck
"use client";
import React, { useContext, useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { addProdToCart } from "@/cartActions";
import { CartContext } from "./CartContextProvider";

function AddToCartBtn({ prod }) {
  const { cart, setCart } = useContext(CartContext);

  const handleAdd = async (id) => {
    const isExist = cart.find((val) => val.id == id);
    if (!isExist) {
      setCart([...cart, prod]);
    }
    // else {
    //   setCart(...cart);
    // }

    const res = await addProdToCart(id);
    if (res.success) {
      alert(res.message);
    } else {
      alert(res.message);
    }
  };
  // const [found, setFound] = useState(false);

  // const handleUpdate = () => {
  //   let currProd = localStorage.getItem("cartProd");
  //   currProd = currProd ? JSON.parse(currProd) : [];
  //   const eleFound = currProd.some((item) => item.id === prod.id);
  //   setFound(eleFound);
  // };

  // useEffect(() => {
  //   handleUpdate();
  // }, []);

  // const handleAdd = (prodId) => {
  //   let currProd = localStorage.getItem("cartProd");
  //   currProd = currProd ? JSON.parse(currProd) : [];
  //   const itemAdd = {
  //     ...prod,
  //     quantity: 1,
  //   };
  //   currProd.push(itemAdd);
  //   localStorage.setItem("cartProd", JSON.stringify(currProd));
  //   setFound(true);
  // };

  // let handleRemove = (prodId) => {
  //   let currProd = localStorage.getItem("cartProd");
  //   if (currProd?.length == 0) return;
  //   currProd = currProd ? JSON.parse(currProd) : [];

  //   const updatedProd = currProd.filter((item) => item.id != prodId);
  //   localStorage.setItem("cartProd", JSON.stringify(updatedProd));
  //   setFound(false);
  // };
  return (
    <div>
      <button className="btn btn-dark" onClick={() => handleAdd(prod.id)}>
        Add
      </button>
      {/* {found ? (
        <button onClick={() => handleRemove(prod.id)} className="btn btn-dark">
          Remove
        </button>
      ) : (
        <button className="btn btn-dark" onClick={() => handleAdd(prod.id)}>
          Add
        </button>
      )} */}
    </div>
  );
}

export default AddToCartBtn;
