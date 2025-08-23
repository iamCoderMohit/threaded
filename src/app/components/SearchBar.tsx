"use client"

import axios from "axios";
import { useState } from "react"
import { extractYouTubeId } from "../main/page";

function SearchBar({setVideoData, setUrl, url, setLoading}: {setVideoData: any, setUrl: any, url: any, setLoading: any}) {
    
    async function handleSearch() {
        const finalUrl = extractYouTubeId(url)
        try {
            setLoading(true)
            const res = await axios.get(`/api/videos?videoId=${finalUrl}`)

            setVideoData(res.data.video)
        } catch (error) {
            console.error(error)
        } finally{
            setLoading(false)
        }
    }

    return (
        <div className="text-white border p-4 flex justify-center items-center gap-5 m-4 border-gray-800 rounded-md backdrop-blur-3xl">
            <label htmlFor="" className="text-xl font-semibold">Enter a You Tube video url here : </label>
            <input type="text" placeholder="eg: https://www.youtube.com/watch?v=xDih5SwFs_c" className="border border-gray-800 p-4 rounded-md w-70"
                onChange={(e) => setUrl(e.target.value)}
            />
            <button className="bg-blue-700 rounded-md p-3 px-8 cursor-pointer text-lg"
            onClick={handleSearch}
            >Search</button>
        </div>
    )
}

export default SearchBar