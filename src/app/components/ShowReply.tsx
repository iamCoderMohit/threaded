"use client"

import { useState } from "react"
import PostReply from "./PostReply"
import MDEditor from "@uiw/react-md-editor"

function ShowReply({ replies, setRefreshComments }: { replies: any[], setRefreshComments: any }) {
  const [activeReplyBox, setActiveReplyBox] = useState<string | null>(null)

  // 🔑 flatten replies regardless of depth
  const flattenReplies = (replies: any[]): any[] => {
    let result: any[] = []
    for (let reply of replies) {
      result.push(reply)
      if (reply.replies && reply.replies.length > 0) {
        result = result.concat(flattenReplies(reply.replies))
      }
    }
    return result
  }

  const allReplies = flattenReplies(replies)

  return (
    <div className="ml-8 mt-3 space-y-4">
      {allReplies.map((reply) => (
        <div key={reply.id} className="">
          {/* --- User info --- */}
          <div className="flex gap-2 items-center">
            <div className="text-white bg-gray-800 rounded-full w-8 h-8 flex justify-center items-center font-bold text-lg">
              {reply.user.username[0]}
            </div>
            <h1 className="text-white font-semibold">{reply.user.username}</h1>
          </div>

          {/* --- Reply bubble --- */}
          <div className="ml-10">
            <h1 className="text-white bg-gray-950 rounded-md p-3">
              {reply.parent?.user?.username && (
                <span className="text-blue-500 cursor-pointer">@{reply.parent.user.username}</span>
              )}          <div className="text-white text-lg  ml-10 rounded-md">
            <MDEditor.Markdown source={reply.content} className="rounded-md p-3" />
          </div>
            </h1>

            {/* --- Reply button --- */}
            <button
              className="text-sm text-blue-400 hover:underline mt-1"
              onClick={() =>
                setActiveReplyBox(activeReplyBox === reply.id ? null : reply.id)
              }
            >
              Reply
            </button>

            {activeReplyBox === reply.id && (
              <div className="mt-2">
                <PostReply
                  videoId={reply.videoId}
                  parentId={reply.id}
                  setRefreshComments={setRefreshComments}
                />
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  )
}

export default ShowReply
