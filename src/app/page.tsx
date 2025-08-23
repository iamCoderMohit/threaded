import Image from "next/image";
import Navbar from "./components/Navbar";

export default function Home() {
  return (
    <div>
      <div className="text-white absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
        <h1 className="text-center text-4xl font-bold">Introducing Threaded</h1>
        <h1 className="text-center text-2xl font-semibold mt-5">Plaform built for developers</h1>
      </div>
    </div>
  );
}
