import { prisma } from "@/lib/prisma";
import { clienteSchema } from "@/lib/validators";
import { NextResponse } from "next/server";

export async function GET() {

    const clientes = await prisma.cliente.findMany({
        where: {
            deletedAt: null,
        },
    });

    return NextResponse.json(clientes);
}

export async function POST(request: Request) {

    const body = await request.json();

    const result = clienteSchema.safeParse(body);

    if (!result.success) {

        return NextResponse.json(
            result.error,
            { status: 400 }
        );
    }

    const cliente =
        await prisma.cliente.create({

            data: result.data
        });

    return NextResponse.json(cliente, {
        status: 201
    });

}