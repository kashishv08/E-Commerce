// app/signin/page.tsx
"use client";
import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signup } from "@/actions";

export default function SignUpPage() {
  const [username, setUserame] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [seller, setSeller] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    const userObj = {
      username,
      email,
      password,
      seller,
    };

    const res = await signup(userObj);
    if (res.success) {
      console.log(res.message);
      setError(res.message);
    } else {
      setError(res.message);
      console.log(res.message);
    }
  };
  return (
    <div className="fixed w-full h-full top-0 left-0 z-50 flex flex-col items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
      <div className="bg-white w-[400px] p-6 rounded-md shadow-sm border items-center justify-center">
        <h3 className="text-lg font-semibold mb-4 justify-between flex">
          <div>Sign up</div>
          <div>
            <button onClick={() => router.back()}>❌</button>
          </div>
        </h3>

        <form onSubmit={handleSubmit} method="POST">
          <label className=" text-sm font-medium mb-1">Username</label>
          <input
            type="text"
            className="border border-gray-400 rounded-sm w-full px-3 py-2 mb-4 text-sm"
            required
            name="username"
            onChange={(e) => setUserame(e.target.value)}
          />
          <label className=" text-sm font-medium mb-1">Password</label>
          <input
            type="password"
            className="border border-gray-400 rounded-sm w-full px-3 py-2 mb-4 text-sm"
            required
            name="password"
            onChange={(e) => setPassword(e.target.value)}
          />
          <label className=" text-sm font-medium mb-1">Email</label>
          <input
            type="email"
            className="border border-gray-400 rounded-sm w-full px-3 py-2 mb-4 text-sm"
            required
            name="email"
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            type="checkbox"
            className="border "
            onChange={(e) => setSeller(e.target.checked)}
          />
          <label>seller?</label>
          <button
            type="submit"
            className="bg-yellow-400 hover:bg-yellow-300 w-full py-2 rounded-md font-semibold text-sm"
          >
            Submit
          </button>
          already have an account <Link href="/login">login</Link>
          {error && <p>{error}</p>}
        </form>
      </div>
    </div>
  );
}
