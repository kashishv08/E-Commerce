//@ts-nocheck
import jwt from "jsonwebtoken";
export const generateToken = (data) => {
  const token = jwt.sign(data, process.env.TOKEN_KEY);
  return token;
};

export const verifyToken = (token) => {
  const data = jwt.verify(token, process.env.TOKEN_KEY);
  return data;
};
