"use client"

import axios from "axios";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Spinner from "../components/Spinner";
const BACKEND_URL = process.env.BACKEND_URL

export default function () {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const router = useRouter()
    const [loading, setLoading] = useState(false)

    async function handleSubmit() {
        try {
            setLoading(true)
            const res = await axios.post(`/api/auth/signin`, {
                email,
                password
            })

            localStorage.setItem('jwt', res.data.token)
            router.push('/main')
        } catch (error) {
            console.log(error)
        } finally{
            setLoading(false)
        }
    }

    return (
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white border border-white rounded-md p-4 flex flex-col gap-4">
            <h1 className="text-center text-xl font-bold">Sign in to your account</h1>
            <span className="text-center font-semibold">Don't have an account <Link href={'/signup'} className="text-blue-700">sign up</Link> </span>
            <input type="email" placeholder="Enter your email" className="border border-gray-800 rounded-md p-2 w-70"
                onChange={(e) => setEmail(e.target.value)}
            />
            <input type="password" placeholder="enter your password" className="border border-gray-800 rounded-md p-2 w-70"
                onChange={(e) => setPassword(e.target.value)}
            />
            <button className="bg-blue-700 rounded-md cursor-pointe flex items-center justify-center gap-3"
            onClick={handleSubmit}
            >Sign in {loading ? <Spinner /> : null }</button>
        </div>
    )
}
