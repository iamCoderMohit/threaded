import { PrismaClient } from "@/generated/prisma";
import { NextRequest, NextResponse } from "next/server";
const prisma = new PrismaClient()
import jwt from 'jsonwebtoken'
import { cookies } from "next/headers";
const JWT_SECRET = process.env.JWT_SECRET

export async function POST(req: NextRequest) {
    const body = await req.json()

    try {
        const userExists = await prisma.user.findUnique({
            where: {
                email: body.email,
                password: body.password
            }
        }) 

        if(!userExists){
            return Response.json({
                "msg": "user doesnt exist"
            }, {
                status: 500
            })
        }

        const payload = {
            sub: userExists.id,
            email: userExists.email
        }
    
        const token = jwt.sign(payload, JWT_SECRET ?? "some default jwt secret")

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