import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";


// GET SINGLE SALARY
export async function GET(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;

    const salary = await prisma.salary.findUnique({
      where: {
        id,
      },
      include: {
        employee: true,
        company: true,
      },
    });

    if (!salary) {
      return NextResponse.json(
        { message: "Salary not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(salary);

  } catch (error) {
    console.log(error);

    return NextResponse.json(
      { message: "Failed to fetch salary" },
      { status: 500 }
    );
  }
}


// UPDATE SALARY
export async function PUT(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const body = await request.json();

    const salary = await prisma.salary.update({
      where: {
        id,
      },
      data: {
        basicSalary: body.basicSalary,
        allowances: body.allowances,
        bonus: body.bonus,
        deductions: body.deductions,
        netSalary:
          body.basicSalary +
          (body.allowances || 0) +
          (body.bonus || 0) -
          (body.deductions || 0),

        paymentStatus: body.paymentStatus,
        paidAt: body.paidAt,
      },
    });

    return NextResponse.json(salary);

  } catch (error) {
    console.log(error);

    return NextResponse.json(
      { message: "Failed to update salary" },
      { status: 500 }
    );
  }
}


// DELETE SALARY
export async function DELETE(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;

    await prisma.salary.delete({
      where: {
        id,
      },
    });

    return NextResponse.json({
      message: "Salary deleted successfully",
    });

  } catch (error) {
    console.log(error);

    return NextResponse.json(
      { message: "Failed to delete salary" },
      { status: 500 }
    );
  }
}