import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// GET Single Company
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const company = await prisma.company.findUnique({
      where: { id },
    });

    if (!company) {
      return NextResponse.json(
        { message: "Company not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(company);
  } catch (error) {
    return NextResponse.json(
      { message: "Failed to fetch company" },
      { status: 500 }
    );
  }
}

// UPDATE Company
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();

    const company = await prisma.company.update({
      where: { id },
      data: body,
    });

    return NextResponse.json(company);
  } catch (error) {
    return NextResponse.json(
      { message: "Failed to update company" },
      { status: 500 }
    );
  }
}

// DELETE Company
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    await prisma.company.delete({
      where: { id },
    });

    return NextResponse.json({
      message: "Company deleted successfully",
    });
  } catch (error) {
    return NextResponse.json(
      { message: "Failed to delete company" },
      { status: 500 }
    );
  }
}