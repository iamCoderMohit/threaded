"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"

function Navbar() {
  const [jwt, setJwt] = useState<string | null>("")
  const [refresh, setRefresh] = useState(false)
  useEffect(() => {
    const jwt = localStorage.getItem('jwt')
    setJwt(jwt)
    setRefresh(false)
  }, [refresh])
  const router = useRouter()
  return (
    <div className="h-20 bg-gray-950 text-white flex justify-between items-center px-10 text-xl font-semibold">
      <div className="cursor-pointer">Logo</div>
      <div className="flex gap-15">
        <Link href={'/'} className="cursor-pointer">Home</Link>
        <Link href={'/'} className="cursor-pointer">About</Link>
        <Link href={'/'} className="cursor-pointer">Features</Link>
      </div>
      <div className="flex gap-10">
        {jwt ? <button className="cursor-pointer"
          onClick={() => (localStorage.clear(), setRefresh(true), router.push('/'))}
        >Log out</button> : <div className="flex gap-5">
          <Link href={'/signin'} className="cursor-pointer">Sign in</Link>
          <Link href={'/signup'} className="cursor-pointer">Sign up</Link>
        </div>}
      </div>
    </div>
  )
}

export default Navbar