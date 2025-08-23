import { PrismaClient } from "@/generated/prisma";
import { NextRequest, NextResponse } from "next/server";

const prisma = new PrismaClient()
const JWT_SECRET = process.env.JWT_SECRET
import jwt from 'jsonwebtoken'

export async function POST(req: NextRequest) {
    const body = await req.json()

    try {
        const userExists = await prisma.user.findUnique({
            where: {
                email: body.email
            }
        })

        if(userExists){
            return Response.json({
                "msg": "user already exists login instead"
            })
        }

        const user = await prisma.user.create({
            data: {
                username: body.username,
                email: body.email,
                password: body.password
            }
        })

        const payload = {
            sub: user.id,
            email: user.email
        }

        const token = jwt.sign(payload, JWT_SECRET ?? "SOME DEFAULT JWT SECRET")

        return Response.json({
            token
        })

    } catch (error) {
        return Response.json({
            error
        }, {
            status: 500
        })
    }
}