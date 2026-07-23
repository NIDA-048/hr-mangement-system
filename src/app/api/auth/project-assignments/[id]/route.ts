import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// DELETE PROJECT ASSIGNMENT
export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    await prisma.projectEmployee.delete({
      where: {
        id,
      },
    });

    return NextResponse.json({
      message: "Employee removed from project successfully",
    });

  } catch (error) {
    console.log(error);

    return NextResponse.json(
      { message: "Failed to remove employee from project" },
      { status: 500 }
    );
  }
}