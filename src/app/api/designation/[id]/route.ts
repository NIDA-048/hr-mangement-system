import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const params = await context.params;

    const designation = await prisma.designation.findUnique({
      where: {
        id: params.id,
      },
      include: {
        company: true,
      },
    });

    if (!designation) {
      return NextResponse.json(
        { message: "Designation not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(designation);

  } catch (error) {
    console.log(error);

    return NextResponse.json(
      { message: "Server Error" },
      { status: 500 }
    );
  }
}
// UPDATE designation
export async function PUT(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const body = await request.json();

    const designation = await prisma.designation.update({
      where: {
        id,
      },
      data: {
        title: body.title,
        description: body.description,
      },
    });

    return NextResponse.json(designation);

  } catch (error) {
    return NextResponse.json(
      { message: "Failed to update designation" },
      { status: 500 }
    );
  }
}
// DELETE DESIGNATION
export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    // Check if designation has employees
    const employeeCount = await prisma.employee.count({
      where: {
        designationId: id,
      },
    });

    if (employeeCount > 0) {
      return NextResponse.json(
        {
          message: "Cannot delete designation because employees are assigned to it.",
        },
        { status: 400 }
      );
    }

    await prisma.designation.delete({
      where: {
        id,
      },
    });

    return NextResponse.json({
      message: "Designation deleted successfully",
    });

  } catch (error) {
    console.log(error);

    return NextResponse.json(
      {
        message: "Failed to delete designation",
      },
      {
        status: 500,
      }
    );
  }
}
