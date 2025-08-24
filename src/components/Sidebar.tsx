//@ts-nocheck
"use client";
import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { useRouter, useSearchParams } from "next/navigation";

function Sidebar() {
  const search = useSearchParams();
  const router = useRouter();

  const min = search.get("min") || "";
  const max = search.get("max") || "";
  const item = search.get("item") || "";
  const rating = search.get("rating") || 0;

  const [minVal, setMinVal] = useState(min);
  const [maxVal, setMaxVal] = useState(max);
  const [ratingVal, setRating] = useState(rating);

  const handleMin = (event) => {
    setMinVal(event?.target.value);
  };

  const handleMax = (event) => {
    setMaxVal(event?.target.value);
  };

  const handleRating = (event) => {
    setRating(event.target.value);
  };

  const handleGo = () => {
    let url = "/search?";
    if (minVal) {
      url = url + "&min=" + minVal;
    }
    if (maxVal) {
      url = url + "&max=" + maxVal;
    }
    if (item) {
      url = url + "&item=" + item;
    }
    if (ratingVal) {
      url = url + "&rating=" + ratingVal;
    }

    router.push(url);
  };

  return (
    <div
      className="d-flex flex-column flex-shrink-0 p-3 text-bg-dark mt-0.5 h-screen"
      style={{ width: "280px" }}
    >
      <input
        type="number"
        name="min"
        id=""
        placeholder="enter min"
        onChange={handleMin}
        className="border-1"
      />
      <input
        type="number"
        name="max"
        id=""
        placeholder="enter max"
        onChange={handleMax}
        className="border-1"
      />
      <br />
      <select
        name="rating"
        id=""
        className="border-1 bg-black"
        onChange={handleRating}
      >
        <option value="1">1</option>
        <option value="2">2</option>
        <option value="3">3</option>
        <option value="4">4</option>
        <option value="5">5</option>
      </select>{" "}
      <br />
      <button className="border-1" onClick={handleGo}>
        Go
      </button>
    </div>
  );
}

export default Sidebar;
