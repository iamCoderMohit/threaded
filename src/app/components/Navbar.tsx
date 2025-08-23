import Link from "next/link"

function Navbar() {
  return (
    <div className="h-20 bg-gray-950 text-white flex justify-between items-center px-10 text-xl font-semibold">
        <div className="cursor-pointer">Logo</div>
        <div className="flex gap-15">
           <Link href={'/'} className="cursor-pointer">Home</Link>
           <Link href={'/'} className="cursor-pointer">About</Link>
           <Link href={'/'} className="cursor-pointer">Features</Link>
        </div>
        <div className="flex gap-10">
            <Link href={'/signin'} className="cursor-pointer">Sign in</Link>
           <Link href={'/signup'} className="cursor-pointer">Sign up</Link>
        </div>
    </div>
  )
}

export default Navbar