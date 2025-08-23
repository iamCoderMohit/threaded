"use client"

import { useEffect, useState } from "react"
import PostReply from "./PostReply"

function ShowReply({ replies, setRefreshComments }: { replies: any, username: any, setRefreshComments: any }) {
    const [showPostReply, setShowPostReply] = useState(false)
    return (
        <div className="ml-25">
            {replies.map((reply: any) => (
                <div className="">
                    <div className="flex gap-2">
                        <div className="text-white bg-gray-800 rounded-full w-8 h-8 flex justify-center items-center font-bold text-lg">{reply.user.username[0]}</div>
                        <h1 className="text-white font-semibold">{reply.user.username}</h1>
                    </div>
                    <div className="ml-10">
                        <h1 className="text-white bg-gray-950 rounded-md p-3"><span className="text-blue-500 cursor-pointer">@</span> {reply.content}</h1>
                        <button className="hover:bg-gray-700 hover:rounded-md p-1 cursor-pointer"
                        onClick={() => setShowPostReply(showPostReply === reply.id ? null : reply.id)}
                        >Reply</button>

                        {showPostReply === reply.id && <PostReply videoId={reply.videoId} parentId={reply.id}  setRefreshComments={setRefreshComments}/> }
                    </div>
                </div>

                //bring code from chat gpt may be to map the replies recursively
            ))}
        </div>
    )
}

export default ShowReply