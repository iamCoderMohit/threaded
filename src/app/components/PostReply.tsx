"use client"

import axios from "axios"
import { useState } from "react"

function PostReply({videoId, parentId, setRefreshComments}: {videoId: any, parentId: any, setRefreshComments: any}) {
    async function handlePost() {
        try {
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
        }
    }

  const [comment, setComment] = useState("")
  return (
    <div className="text-white w-3/4 mx-auto bg-gray-900 rounded-md p-3 mt-5">
      <input type="text" className="border border-white"
      onChange={(e) => setComment(e.target.value)}
      />
      <button className="bg-blue-700"
      onClick={handlePost}
      >Post</button>
    </div>
  )
}


export default PostReply