import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAuthUser, unauthorizedResponse } from "@/lib/authGuard";


// GET ALL PROJECTS + FILTERS
export async function GET(request: NextRequest) {

  const user = getAuthUser(request);

  if (!user) {
    return unauthorizedResponse();
  }


  try {

    const searchParams = request.nextUrl.searchParams;

    const companyId = searchParams.get("companyId");
    const status = searchParams.get("status");


    const projects = await prisma.project.findMany({

      where: {

        ...(companyId && { companyId }),

        ...(status && {
          status: status as any
        }),

      },


      include: {

        company: true,

        employees: {

          include: {

            employee: true,

          },

        },

      },

    });



    return NextResponse.json(projects);



  } catch (error) {


    console.log(error);


    return NextResponse.json(

      {
        message: "Failed to fetch projects",
      },

      {
        status: 500,
      }

    );

  }

}




// CREATE PROJECT
export async function POST(request: NextRequest) {


  const user = getAuthUser(request);


  if (!user) {

    return unauthorizedResponse();

  }



  try {


    const body = await request.json();



    const project = await prisma.project.create({

      data: {

        name: body.name,

        description: body.description,


        startDate: new Date(body.startDate),


        endDate: body.endDate
          ? new Date(body.endDate)
          : null,


        status: body.status || "PLANNED",


        companyId: body.companyId,

      },

    });



    return NextResponse.json(

      project,

      {
        status: 201,
      }

    );



  } catch (error) {


    console.log(error);



    return NextResponse.json(

      {
        message: "Failed to create project",
      },

      {
        status: 500,
      }

    );


  }

}