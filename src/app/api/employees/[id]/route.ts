import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;

    const employee = await prisma.employee.findUnique({
      where: {
        id,
      },
      include: {
        company: true,
        designation: true,
      },
    });

    if (!employee) {
      return NextResponse.json(
        { message: "Employee not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(employee);

  } catch (error) {
    console.log(error);

    return NextResponse.json(
      { message: "Server Error" },
      { status: 500 }
    );
  }
}
// UPDATE Employee
export async function PUT(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const body = await request.json();

    const employee = await prisma.employee.update({
      where: {
        id,
      },
      data: {
        firstName: body.firstName,
        lastName: body.lastName,
        email: body.email,
        phone: body.phone,
        address: body.address,
        status: body.status,
      },
    });

    return NextResponse.json(employee);

  } catch (error) {
    console.log(error);

    return NextResponse.json(
      { message: "Failed to update employee" },
      { status: 500 }
    );
  }
}
// DELETE Employee
export async function DELETE(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;

    await prisma.employee.delete({
      where: {
        id,
      },
    });

    return NextResponse.json({
      message: "Employee deleted successfully",
    });

  } catch (error) {
    console.log(error);

    return NextResponse.json(
      { message: "Failed to delete employee" },
      { status: 500 }
    );
  }
}