import { NextRequest, NextResponse } from "next/server"
import jwt from 'jsonwebtoken'
const JWT_SECRET = process.env.JWT_SECRET

export interface CustomNextRequest extends NextRequest {
    user: any;
}

export default function middlware(req: CustomNextRequest) {
    const jwtToken = req.headers.get("authorization")
    
    
    if (!jwtToken) {
        return Response.json({
            msg: "please provide a valid jwt"
        }, {
            status: 500
        })
    }
    
    const token = jwtToken?.split(" ")[1]
    try {
        const decoded = jwt.verify(token, JWT_SECRET!)
        const requestHeaders = new Headers(req.headers)
        requestHeaders.set("x-user", JSON.stringify(decoded))

        return NextResponse.next({ request: { headers: requestHeaders }, })

    } catch (error) {
        return Response.json({
            error: "unauthorized"
        }, {
            status: 401
        })
    }


}

export const config = {
    runtime: 'nodejs',
    matcher: ['/api/comments', '/api/auth/me']
}