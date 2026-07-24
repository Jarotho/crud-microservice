import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {

    const { id } = await params;

    const cliente =
        await prisma.cliente.findUnique({

            where: {
                id: Number(id),
                deletedAt: null,
            }
        });

    if (!cliente)
        return NextResponse.json(
            {
                error: "No encontrado"
            },
            {
                status: 404
            }
        );

    return NextResponse.json(cliente);

}

export async function PUT(request: Request, { params }: { params: Promise<{ id: string }> }) {

    const { id } = await params;

    const body = await request.json();

    const cliente =
        await prisma.cliente.update({

            where: {
                id: Number(id)
            },

            data: body

        });

    return NextResponse.json(cliente);

}

export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {

    const { id } = await params;

    await prisma.cliente.update({
        where: { id },
            data: {
                deletedAt: new Date(),
            },
    });

    return NextResponse.json({

        message: "Eliminado"

    });

}