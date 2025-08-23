"use client"

import { useState } from "react";
import SearchBar from "../components/SearchBar";
import ShowVideo from "../components/ShowVideo";
import Comments from "../components/Comments";
import PostReply from "../components/PostReply";

    export function extractYouTubeId(url: string): string | null {
        // Direct ID case (11-char alphanumeric)
        if (/^[a-zA-Z0-9_-]{11}$/.test(url)) return url;

        // Regex to capture different YouTube URL formats
        const regex =
            /(?:https?:\/\/)?(?:www\.)?(?:youtube\.com\/(?:watch\?v=|embed\/|v\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/;

        const match = url.match(regex);
        return match ? match[1] : null;
    }

export default function(){
    const [videoData, setVideoData] = useState([])
    const [url, setUrl] = useState("")
    const [showComments, setShowComments] = useState(false)
    const [loading, setLoading] = useState(false)
    return <div>
        <SearchBar setVideoData={setVideoData} setUrl={setUrl} url={url} setLoading={setLoading}/>
        <ShowVideo videoData={videoData} setShowComments={setShowComments} loading={loading} />

        {showComments ? <Comments videoId={extractYouTubeId(url)}  /> : null}
    </div>
}