import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { prisma } from "@/lib/prisma";


export async function POST(request: Request) {

  try {

    const body = await request.json();

    const {
      email,
      password,
    } = body;


    // Validation

    if (!email || !password) {

      return NextResponse.json(
        {
          message: "Email and password are required",
        },
        {
          status: 400,
        }
      );

    }


    // Find user

    const user = await prisma.user.findUnique({
      where: {
        email,
      },
    });


    if (!user) {

      return NextResponse.json(
        {
          message: "Invalid email or password",
        },
        {
          status: 401,
        }
      );

    }


    // Compare password

    const isPasswordValid =
      await bcrypt.compare(
        password,
        user.passwordHash
      );


    if (!isPasswordValid) {

      return NextResponse.json(
        {
          message: "Invalid email or password",
        },
        {
          status: 401,
        }
      );

    }


    // Generate JWT

    const token = jwt.sign(
      {
        userId: user.id,
        email: user.email,
        role: user.role,
      },
      process.env.JWT_SECRET!,
      {
        expiresIn: "1d",
      }
    );


    return NextResponse.json({

      message: "Login successful",

      token,

      user: {

        id: user.id,

        name: user.name,

        email: user.email,

        role: user.role,

        isActive: user.isActive,

      },

    });


  } catch (error) {

    console.log(error);


    return NextResponse.json(
      {
        message: "Server error",
      },
      {
        status: 500,
      }
    );

  }

}