import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAuthUser, unauthorizedResponse } from "@/lib/authGuard";


// GET all employees + Search + Filters
export async function GET(request: NextRequest) {

  const user = getAuthUser(request);

  if (!user) {
    return unauthorizedResponse();
  }


  try {

    const searchParams = request.nextUrl.searchParams;

    const companyId = searchParams.get("companyId");
    const designationId = searchParams.get("designationId");
    const status = searchParams.get("status");
    const search = searchParams.get("search");


    const employees = await prisma.employee.findMany({

      where: {

        ...(companyId && { companyId }),

        ...(designationId && { designationId }),

        ...(status && { status: status as any }),


        ...(search && {

          OR: [

            {
              firstName: {
                contains: search,
                mode: "insensitive",
              },
            },

            {
              lastName: {
                contains: search,
                mode: "insensitive",
              },
            },

            {
              email: {
                contains: search,
                mode: "insensitive",
              },
            },

            {
              employeeCode: {
                contains: search,
                mode: "insensitive",
              },
            },

          ],

        }),

      },


      include: {

        company: true,

        designation: true,

      },


    });


    return NextResponse.json(employees);



  } catch (error) {

    console.log(error);


    return NextResponse.json(

      {
        message: "Failed to fetch employees",
      },

      {
        status: 500,
      }

    );

  }

}



// CREATE employee
export async function POST(request: NextRequest) {


  const user = getAuthUser(request);


  if (!user) {

    return unauthorizedResponse();

  }



  try {


    const body = await request.json();



    const employee = await prisma.employee.create({

      data: {

        employeeCode: body.employeeCode,

        firstName: body.firstName,

        lastName: body.lastName,

        email: body.email,

        phone: body.phone,

        address: body.address,

        joiningDate: new Date(body.joiningDate),

        companyId: body.companyId,

        designationId: body.designationId,

        managerId: body.managerId || null,

        status: body.status || "ACTIVE",

      },

    });



    return NextResponse.json(employee);



  } catch (error) {


    console.log(error);



    return NextResponse.json(

      {
        message: "Failed to create employee",
      },

      {
        status: 500,
      }

    );


  }

}