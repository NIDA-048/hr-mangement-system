import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";


export async function POST(request: Request) {

  try {

    const body = await request.json();

    const {
      name,
      email,
      password,
    } = body;


    // Validation

    if (!name || !email || !password) {

      return NextResponse.json(
        {
          message: "All fields are required",
        },
        {
          status: 400,
        }
      );

    }


    // Email validation

    const emailRegex =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


    if (!emailRegex.test(email)) {

      return NextResponse.json(
        {
          message: "Invalid email format",
        },
        {
          status: 400,
        }
      );

    }


    // Password length

    if (password.length < 6) {

      return NextResponse.json(
        {
          message: "Password must be at least 6 characters",
        },
        {
          status: 400,
        }
      );

    }


    // Check existing user

    const existingUser =
      await prisma.user.findUnique({
        where: {
          email,
        },
      });


    if (existingUser) {

      return NextResponse.json(
        {
          message: "Email already registered",
        },
        {
          status: 409,
        }
      );

    }


    // Hash password

    const passwordHash =
      await bcrypt.hash(password, 10);



    // Create user

    const user =
      await prisma.user.create({

        data: {

          name,

          email,

          passwordHash,

        },

        select: {

          id: true,

          name: true,

          email: true,

          role: true,

          isActive: true,

        },

      });



    return NextResponse.json(
      {
        message: "Signup successful",
        user,
      },
      {
        status: 201,
      }
    );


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