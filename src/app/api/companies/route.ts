import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAuthUser, unauthorizedResponse } from "@/lib/authGuard";


// GET - All Companies
export async function GET(request: NextRequest) {

  const user = getAuthUser(request);

  if (!user) {
    return unauthorizedResponse();
  }


  try {

    const companies = await prisma.company.findMany({

      orderBy: {
        createdAt: "desc",
      },

    });


    return NextResponse.json(companies);


  } catch (error) {

    return NextResponse.json(
      { message: "Failed to fetch companies" },
      { status: 500 }
    );

  }

}



// POST - Create Company
export async function POST(request: NextRequest) {


  const user = getAuthUser(request);

  if (!user) {
    return unauthorizedResponse();
  }



  try {

    const body = await request.json();


    const {
      name,
      email,
      phone,
      address,
      website,
      status,
      ownerId,
    } = body;



    if (!name || !ownerId) {

      return NextResponse.json(
        {
          message: "Name and Owner ID are required",
        },
        {
          status: 400,
        }
      );

    }



    const company = await prisma.company.create({

      data: {

        name,

        email,

        phone,

        address,

        website,

        status,

        ownerId,

      },

    });



    return NextResponse.json(
      company,
      {
        status: 201,
      }
    );



  } catch (error) {


    return NextResponse.json(
      {
        message: "Failed to create company",
      },
      {
        status: 500,
      }
    );


  }

}