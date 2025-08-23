import { PrismaClient } from "@/generated/prisma";
import { CustomNextRequest } from "@/middleware";
import { NextApiResponse } from "next";
import { NextRequest } from "next/server";
const prisma = new PrismaClient()

type Comment = {
  id: string
  content: string
  createdAt: Date
  videoId: string
  userId: string
  parentId: string | null
  replies?: Comment[]
}

export function nestComments(comments: Comment[]): Comment[] {
  const map: Record<string, Comment> = {};
  const roots: Comment[] = [];

  // First pass: create a map with empty replies only for top-level comments
  comments.forEach(comment => {
      map[comment.id] = { ...comment, replies: [] };
    if (!comment.parentId) {
      roots.push(map[comment.id]);
    }
  });

  // Second pass: attach immediate replies to their parent
  comments.forEach(comment => {
    if (comment.parentId && map[comment.parentId]) {
      map[comment.parentId].replies!.push(map[comment.id]);
    }
  });

  return roots;
}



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
        const video = await prisma.comment.findMany({
            where: {
                videoId
            },
            include: {
                user: {
                    select: {username: true, email: true}
                },
                parent: {
                    select: {
                        user: {select: {username: true}}
                    }
                }
            }
        })
        //@ts-ignore
        const nested = nestComments(video)

        return Response.json({
            nested
        })

    } catch (error) {
        return Response.json({
            error
        }, {
            status: 500
        })
    }
}

export async function POST(req: CustomNextRequest) {
    const body = await req.json()
    const videoId = req.nextUrl.searchParams.get('videoId')

    const user = req.headers.get('x-user')
    //@ts-ignore
    const userId = JSON.parse(user).sub

    if (!videoId) {
        return Response.json({
            error: "video id could not be found"
        }, {
            status: 500
        })
    }

    try {
        let parentId = body.parentId || null

        if(parentId){
            const parent = await prisma.comment.findUnique({where: {id: parentId}})

            if(!parent){
                return Response.json({error: "parent comment could not be found"}, {status: 404})
            }
        }

        const comment = await prisma.comment.create({
            data: {
                content: body.content,
                videoId: videoId,
                userId: userId,
                parentId: parentId
            }
        })

        return Response.json({
            comment
        })
    } catch (error) {
        return Response.json({
            error
        }, {
            status: 500
        })
    }

}