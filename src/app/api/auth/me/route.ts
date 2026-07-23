import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { verifyToken } from "@/lib/auth";


export async function GET(request: Request) {

  try {

    const authHeader = request.headers.get(
      "authorization"
    );


    if (!authHeader) {

      return NextResponse.json(
        {
          message: "Authentication required",
        },
        {
          status: 401,
        }
      );

    }


    const token = authHeader.split(" ")[1];


    if (!token) {

      return NextResponse.json(
        {
          message: "Invalid token format",
        },
        {
          status: 401,
        }
      );

    }


    const decoded = verifyToken(token);


    const user = await prisma.user.findUnique({

      where: {
        id: decoded.userId,
      },

      select: {

        id: true,

        name: true,

        email: true,

        role: true,

        isActive: true,

      },

    });



    if (!user) {

      return NextResponse.json(
        {
          message: "User not found",
        },
        {
          status: 404,
        }
      );

    }


    return NextResponse.json(user);


  } catch (error) {

    console.log(error);


    return NextResponse.json(
      {
        message: "Invalid or expired token",
      },
      {
        status: 401,
      }
    );

  }

}