import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAuthUser, unauthorizedResponse } from "@/lib/authGuard";


// GET ALL DESIGNATIONS
export async function GET(request: NextRequest) {

  const user = getAuthUser(request);

  if (!user) {
    return unauthorizedResponse();
  }


  try {

    const designations = await prisma.designation.findMany({

      include: {
        company: true,
      },

    });


    return NextResponse.json(designations);


  } catch (error) {

    console.log(error);


    return NextResponse.json(

      {
        message: "Failed to fetch designations",
      },

      {
        status: 500,
      }

    );

  }

}



// CREATE DESIGNATION
export async function POST(request: NextRequest) {


  const user = getAuthUser(request);


  if (!user) {
    return unauthorizedResponse();
  }



  try {


    const body = await request.json();



    const designation = await prisma.designation.create({

      data: {

        title: body.title,

        description: body.description,

        companyId: body.companyId,

      },

    });



    return NextResponse.json(

      designation,

      {
        status: 201,
      }

    );



  } catch (error) {


    console.log(error);



    return NextResponse.json(

      {
        message: "Failed to create designation",
      },

      {
        status: 500,
      }

    );


  }

}