//@ts-nocheck
"use server";

import { redirect, useRouter } from "next/navigation";
import prismaClient from "./services/prisma";
import { cookies } from "next/headers";
import { generateToken } from "./services/jwt";

export const addProdTodb = async (productData: any) => {
  try {
    const prod = await prismaClient.product.create({
      data: productData,
    });
    return {
      success: true,
      data: prod,
    };
  } catch (err) {
    return {
      success: false,
      message: "Something Went Wrong",
    };
  }
  // const data = await fetch("https://dummyjson.com/products?limit=197");
  // const parsedData = await data.json();
  // let prod = parsedData?.products || [];
  // console.log(prod);

  // for (const item of prod) {
  //   const productData = {
  //     title: item.title,
  //     desc: item.description,
  //     price: item.price,
  //     category: item.category,
  //     image_url: item.thumbnail,
  //   };
  //   await prismaClient.product.create({
  //     data: productData,
  //   });
  // }
};

export const delProdFromDb = async (id: any) => {
  try {
    const prod = await prismaClient.product.delete({
      where: {
        id: id,
      },
    });
    return {
      success: true,
      message: "Prod deleted",
    };
  } catch (e) {
    console.log(e.message);
    return {
      success: false,
      message: "Something went wrong",
    };
  }
};

export const editProdTodb = async (productData, id) => {
  //   try {
  const prod = await prismaClient.product.update({
    where: {
      id: id,
    },
    data: productData,
  });
  return {
    success: true,
    data: prod,
  };
  //   } catch (err) {
  //     return {
  //       success: false,
  //       message: "Something Went Wrong",
  //     };
  //   }
};

export const signup = async (userObj: any) => {
  const isUser = await prismaClient.user.findUnique({
    where: {
      username: userObj.username,
      email: userObj.email,
    },
  });
  // try{
  if (!isUser) {
    const user = await prismaClient.user.create({
      data: userObj,
    });

    const token = generateToken({
      id: user.id,
    });

    const cookie = await cookies();
    cookie.set("amazonToken", token);

    redirect("/");

    return {
      success: true,
      // data: user,
      message: "Successfully registered :)",
    };
  } else {
    return {
      success: false,
      message: "User already Exist",
    };
  }
  // } catch (err) {
  //   console.log(err.message);
  // }
};

export const login = async (userObj: any) => {
  const isUser = await prismaClient.user.findUnique({
    where: {
      username: userObj.username,
      email: userObj.email,
    },
  });

  if (isUser) {
    if (isUser.password == userObj.password && isUser.email == userObj.email) {
      const token = generateToken({
        id: isUser.id,
      });

      const cookie = await cookies();
      cookie.set("amazonToken", token);

      redirect("/");
      // return {
      //   success: true,
      //   message: "Successfully Login :)",
      // };
    } else {
      return {
        success: false,
        message: "Invalid Creds",
      };
    }
  } else {
    redirect("/signup");
    // return {
    //   success: false,
    //   message: "user not found",
    // };
  }
};

export const logout = async () => {
  const cookie = await cookies();
  const token = cookie.get("amazonToken")?.value;
  if (!token) redirect("/signup");
  else {
    cookie.delete("amazonToken");
  }
};
