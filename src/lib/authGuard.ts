import { NextResponse } from "next/server";
import { verifyToken, JwtPayload } from "@/lib/auth";


export function getAuthUser(request: Request): JwtPayload | null {

  try {

    const authHeader =
      request.headers.get("authorization");


    if (!authHeader) {
      return null;
    }


    const parts = authHeader.split(" ");


    if (
      parts.length !== 2 ||
      parts[0] !== "Bearer"
    ) {
      return null;
    }


    const token = parts[1];


    const user =
      verifyToken(token);


    return user;


  } catch (error) {

    return null;

  }

}



export function unauthorizedResponse() {

  return NextResponse.json(
    {
      message: "Authentication required",
    },
    {
      status: 401,
    }
  );

}