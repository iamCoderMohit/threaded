import { PrismaClient } from "@/generated/prisma";
import { NextRequest } from "next/server";
const prisma = new PrismaClient

export async function GET(req: NextRequest) {
    const userHeader = req.headers.get('x-user')
    //@ts-ignore
    const userId = JSON.parse(userHeader).sub

    try {
        const user = await prisma.user.findUnique({
            where: {
                id: userId
            },
            select: {
                username: true,
                email: true
            }
        })

        return Response.json({
            user
        })
    } catch (error) {
        return Response.json({
            error
        }, { status: 404 })
    }
}