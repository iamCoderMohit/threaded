"use client"

import axios from "axios"
import dynamic from "next/dynamic";
import { useState } from "react"

const MDEditor = dynamic(() => import("@uiw/react-md-editor"), { ssr: false });
// import { Markdown } from "@uiw/react-md-editor";
import Markdown from "@uiw/react-md-editor"
import Spinner from "./Spinner";

function PostReply({videoId, parentId, setRefreshComments}: {videoId: any, parentId: any, setRefreshComments: any}) {
    const [loading, setLoading] = useState(false)
    async function handlePost() {
        try {
            setLoading(true)
            const res = await axios.post(`/api/comments?videoId=${videoId}`, {
                content: comment,
                parentId: parentId
            }, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('jwt')}`
                }
            })
            setRefreshComments(true)
        } catch (error) {
            console.error(error)
        } finally{
            setLoading(false)
        }
    }

  const [comment, setComment] = useState("")
  return (
    <div className="text-white w-3/4 mx-auto bg-gray-900 rounded-md p-3 mt-5">
      <MDEditor value={comment} onChange={(value) => setComment(value ?? "")} />
      <button className="bg-blue-700 p-1 px-5 rounded-md mt-5 flex items-center justify-center gap-2"
      onClick={handlePost}
      >Post {loading ? <div className="w-5"><Spinner /></div> : null }</button>
    </div>
  )
}


export default PostReply