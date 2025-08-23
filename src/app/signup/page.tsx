"use client"

import axios from "axios";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Spinner from "../components/Spinner";

export default function() {
    const [username, setUsername] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const router = useRouter()
    const [loading, setLoading] = useState(false)

    async function handleSubmit() {
        try {
            setLoading(true)
            const res = await axios.post('/api/auth/signup', {
                username,
                email,
                password
            })

            localStorage.setItem('jwt', res.data.token)
            router.push('/main')
        } catch (error) {
            console.error(error)
        } finally{
            setLoading(false)
        }
    }

  return (
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white border border-white rounded-md p-4 flex flex-col gap-4">
        <h1 className="text-center text-xl font-bold">Sign up for free</h1>
        <span className="text-center font-semibold">Already have an account <Link href={'/signin'} className="text-blue-700">sign in</Link> </span>
        <input type="text" placeholder="create a username (coderMohit)" className="border border-gray-800 rounded-md p-2 w-70" 
        onChange={(e) => setUsername(e.target.value)}
        />
        <input type="email" placeholder="Enter your email" className="border border-gray-800 rounded-md p-2 w-70" 
        onChange={(e) => setEmail(e.target.value)}
        />
        <input type="password" placeholder="create a strong password" className="border border-gray-800 rounded-md p-2 w-70" 
        onChange={(e) => setPassword(e.target.value)}
        />
        <button className="bg-blue-700 rounded-md cursor-pointer flex items-center justify-center gap-3"
        onClick={handleSubmit}
        >Sign up {loading ? <Spinner /> : null}  </button>
    </div>
  )
}
