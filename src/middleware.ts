import { NextRequest, NextResponse } from "next/server"
import jwt from 'jsonwebtoken'
const JWT_SECRET = process.env.JWT_SECRET

export default function middlware(req: NextRequest) {
    const jwtToken = req.headers.get("authorization")

    const token = jwtToken?.split(" ")[1]

    try {
        jwt.verify(token, JWT_SECRET)
    } catch (error) {
        return Response.json({
            "msg": "unauthorized"
        }, {
            status: 401
        })
    }

    return NextResponse.next()
}

//was tryna make a validate user middleware which validates the user and stores the details of user via decoding the jwt, and stores it to the req.user (maybe), we need these details later in the comments table

export const config = {
    matcher: '/api/comments'
}