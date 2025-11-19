const jwt = require("jsonwebtoken");
import { Response } from "express";
import { UserType } from "../types&constants/general";

export async function encodeJWT(
  payload: Pick<UserType, "email" | "password">[]
) {
  return jwt.sign(payload, process.env.SECRET, {
    algorithm: process.env.ALGO,
    expiresIn: process.env.EXPIRESIN,
  });
}

export async function decodeJWT(token: any, res: Response, roleAccept: any) {
  try {
    if (!token || !token.startsWith("Bearer ")) {
      return res.status(400).send("Token missing or malformed");
    }

    const actualToken = token.split(" ")[1];
    console.log(roleAccept)

    const decoded = jwt.verify(actualToken, process.env.SECRET);

    if (!decoded.role) {
      return false;
    }

    return decoded;
  } catch (error: any) {
    return false;
  }
}
