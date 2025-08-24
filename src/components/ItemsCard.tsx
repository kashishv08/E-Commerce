// @ts-nocheck
"use client";
import React, { useState } from "react";
import Card from "./Card";

function ItemsCard({ initialProducts }) {
  const [products, setProducts] = useState(initialProducts);
  const [sortProd, setSortProd] = useState("none");

  // const [rating, setRating] = useState(1);

  // let filteredProd = products.filter((val) => {
  //   return val.rating >= rating;
  // });
  let sortedProd = [...products];
  if (sortProd === "asc") {
    sortedProd.sort((a, b) => a.price - b.price);
  } else if (sortProd === "desc") {
    sortedProd.sort((a, b) => b.price - a.price);
  }

  const handleDelState = (id) => {
    const updatedProd = products.filter((val) => {
      return val.id != id;
    });
    setProducts(updatedProd);
  };

  const handleUpdateState = (data, id) => {
    const updatedProd = products.map((val) => {
      if (val.id == id) {
        return {
          id: val.id,
          ...data,
        };
      }
      return val;
    });
    setProducts(updatedProd);
  };
  return (
    <>
      <div className="w-full bg-white relative">
        <div className="w-full">
          <img
            src="https://images-eu.ssl-images-amazon.com/images/G/31/Prime/GoLive/Headers/PD25_GW_Hero_H1_Static_Timer_pse_2x._CB788982972_.jpg"
            alt="Join Prime"
            className="w-full object-cover"
          />
        </div>

        <div className="-mt-60 px-4 z-2 relative">
          <div className="bg-white p-4 rounded shadow-md">
            <h2 className="text-xl font-semibold mb-4">Recommended for You</h2>
            <div>
              <select
                name=""
                value={sortProd}
                id=""
                onChange={(e) => setSortProd(e.target.value)}
              >
                <option value="asc">Inc</option>
                <option value="desc">Dec</option>
                <option value="none">None</option>
              </select>
              {/* <select
          name=""
          value={rating}
          id=""
          onChange={(e) => setRating(e.target.value)}
        >
          <option value="1">1</option>
          <option value="2">2</option>
          <option value="3">3</option>
          <option value="4">4</option>
          <option value="5">5</option>
        </select> */}
            </div>
            <div className="flex flex-wrap justify-center gap-4">
              {sortedProd.map((prod) => (
                <Card
                  key={prod.id}
                  prod={prod}
                  handleDelState={handleDelState}
                  handleUpdateState={handleUpdateState}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default ItemsCard;
