import { PrismaClient } from "@/generated/prisma";
import { NextApiResponse } from "next";
import { NextRequest } from "next/server";
const prisma = new PrismaClient()

export async function GET(req: NextRequest, res: NextApiResponse) {
    const videoId = req.nextUrl.searchParams.get("videoId")

    if (!videoId) {
        return Response.json({
            "error": "please provide a valid id"
        }, {
            status: 500
        })
    }

    try {
        const video = await prisma.video.findUnique({
            where: {
                videoId
            },
            include: {
                comments: true
            }
        })

        return Response.json({
            video
        })

    } catch (error) {
        return Response.json({
            error
        }, {
            status: 500
        })
    }
}

export async function POST(req: NextRequest) {
    const body = await req.json()
    const videoId = req.nextUrl.searchParams.get('videoId')

    return Response.json({
        msg: "done"
    })
}