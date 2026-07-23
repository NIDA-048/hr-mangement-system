import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";


// GET SINGLE PROJECT
export async function GET(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;

    const project = await prisma.project.findUnique({
      where: {
        id,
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

    if (!project) {
      return NextResponse.json(
        { message: "Project not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(project);

  } catch (error) {
    console.log(error);

    return NextResponse.json(
      { message: "Failed to fetch project" },
      { status: 500 }
    );
  }
}


// UPDATE PROJECT
export async function PUT(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const body = await request.json();

    const project = await prisma.project.update({
      where: {
        id,
      },
      data: {
        name: body.name,
        description: body.description,
        startDate: body.startDate
          ? new Date(body.startDate)
          : undefined,

        endDate: body.endDate
          ? new Date(body.endDate)
          : null,

        status: body.status,
      },
    });

    return NextResponse.json(project);

  } catch (error) {
    console.log(error);

    return NextResponse.json(
      { message: "Failed to update project" },
      { status: 500 }
    );
  }
}


// DELETE PROJECT
export async function DELETE(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;

    await prisma.project.delete({
      where: {
        id,
      },
    });

    return NextResponse.json({
      message: "Project deleted successfully",
    });

  } catch (error) {
    console.log(error);

    return NextResponse.json(
      { message: "Failed to delete project" },
      { status: 500 }
    );
  }
}