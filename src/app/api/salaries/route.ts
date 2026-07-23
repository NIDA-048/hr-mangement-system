import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAuthUser, unauthorizedResponse } from "@/lib/authGuard";


// GET ALL SALARIES + FILTERS
export async function GET(request: NextRequest) {

  const user = getAuthUser(request);

  if (!user) {
    return unauthorizedResponse();
  }


  try {

    const searchParams = request.nextUrl.searchParams;


    const companyId = searchParams.get("companyId");
    const employeeId = searchParams.get("employeeId");
    const month = searchParams.get("month");
    const year = searchParams.get("year");
    const paymentStatus = searchParams.get("paymentStatus");



    const salaries = await prisma.salary.findMany({

      where: {

        ...(companyId && { companyId }),

        ...(employeeId && { employeeId }),

        ...(month && { month: Number(month) }),

        ...(year && { year: Number(year) }),

        ...(paymentStatus && {
          paymentStatus: paymentStatus as any
        }),

      },


      include: {

        employee: true,

        company: true,

      },

    });



    return NextResponse.json(salaries);



  } catch (error) {


    console.log(error);


    return NextResponse.json(

      {
        message: "Failed to fetch salaries",
      },

      {
        status: 500,
      }

    );

  }

}



// CREATE SALARY
export async function POST(request: NextRequest) {


  const user = getAuthUser(request);


  if (!user) {
    return unauthorizedResponse();
  }



  try {


    const body = await request.json();



    const salary = await prisma.salary.create({

      data: {

        employeeId: body.employeeId,

        companyId: body.companyId,


        month: body.month,

        year: body.year,


        basicSalary: body.basicSalary,

        allowances: body.allowances || 0,

        bonus: body.bonus || 0,

        deductions: body.deductions || 0,


        netSalary:

          body.basicSalary +

          (body.allowances || 0) +

          (body.bonus || 0) -

          (body.deductions || 0),


        paymentStatus:
          body.paymentStatus || "PENDING",

      },

    });



    return NextResponse.json(
      salary,
      {
        status: 201,
      }
    );



  } catch (error) {


    console.log(error);



    return NextResponse.json(

      {
        message: "Failed to create salary",
      },

      {
        status: 500,
      }

    );


  }

}