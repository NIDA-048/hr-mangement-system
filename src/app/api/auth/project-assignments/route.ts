import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// GET ALL ASSIGNMENTS
export async function GET() {
  try {
    const assignments = await prisma.projectEmployee.findMany({
      include: {
        project: true,
        employee: true,
      },
    });

    return NextResponse.json(assignments);
  } catch (error) {
    console.log(error);

    return NextResponse.json(
      { message: "Failed to fetch assignments" },
      { status: 500 }
    );
  }
}

// CREATE ASSIGNMENT
export async function POST(request: Request) {
  try {
    const body = await request.json();

    const exists = await prisma.projectEmployee.findFirst({
      where: {
        projectId: body.projectId,
        employeeId: body.employeeId,
      },
    });

    if (exists) {
      return NextResponse.json(
        { message: "Employee already assigned to this project" },
        { status: 409 }
      );
    }

    const assignment = await prisma.projectEmployee.create({
      data: {
        projectId: body.projectId,
        employeeId: body.employeeId,
        role: body.role,
      },
    });

    return NextResponse.json(assignment, { status: 201 });
  } catch (error) {
    console.log(error);

    return NextResponse.json(
      { message: "Failed to assign employee" },
      { status: 500 }
    );
  }
}