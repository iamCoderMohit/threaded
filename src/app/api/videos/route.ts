import { PrismaClient } from "@/generated/prisma"
import axios from "axios"
import { NextRequest } from "next/server"

const API_KEY = process.env.API_KEY

const prisma = new PrismaClient()

export async function GET(req: NextRequest) {

    const videoId = req.nextUrl.searchParams.get('videoId')

    if (!videoId) {
        return Response.json({
            "msg": "please provide a valid id"
        })
    }

    try {
        const exists = await prisma.video.findFirst({
            where: {
                videoId
            }
        })

        if (exists) {
            return Response.json({
                video: exists
            })
        }
        const res = await axios.get(`https://www.googleapis.com/youtube/v3/videos?part=snippet,statistics&id=${videoId}&key=${API_KEY}
`)

        const video = await prisma.video.create({
            data: {
                videoId,
                title: res.data.items[0].snippet.title,
                channel: res.data.items[0].snippet.channelTitle,
                thumbnail: res.data.items[0].snippet.thumbnails.default.url
            }
        })

        return Response.json({
            video
        })
    } catch (error) {
        return Response.json({
            error: error
        }, {
            status: 500
        })
    }
}