import axios from "axios"
import { useEffect, useState } from "react"
import PostComment from "./PostComment"
import PostReply from "./PostReply"
import ShowReply from "./ShowReply"

function ShowComments({ comments, setRefreshComments }: { comments: any, setRefreshComments: any }) {
  const [user, setUser] = useState<{ username: string, email: string }>({ username: "", email: "" })
  const [activeReply, setActiveReply] = useState("")
  const [allReplies, setAllReplies] = useState("")
  // useEffect(() => {
  //   async function fetchUser() {
  //     const res = await axios.get('/api/auth/me', {
  //       headers: {
  //         Authorization: `Bearer ${localStorage.getItem('jwt')}`
  //       }
  //     })

  //     setUser(res.data.user)
  //   }
  //   fetchUser()
  // }, [])
  return (
    <div>
      {comments.map((comment: any) => (
        <div className=" items-center gap-8 mt-5 relative">
          {comment.user.username ? 
          <div className="flex gap-2">
            <div className="text-white bg-gray-800 rounded-full w-8 h-8 flex justify-center items-center font-bold text-lg">{comment.user.username[0]}</div>
            <h1 className="text-white font-semibold">{comment.user.username}</h1>
          </div>
          : null}
          <h1 className="text-white bg-gray-950 text-lg p-2 rounded-md ml-10">{comment.content}</h1>
          {activeReply === comment.id && <PostReply videoId={comment.videoId} parentId={comment.id} setRefreshComments={setRefreshComments} />}

            {comment.replies.length > 0 ? <button className="cursor-pointer p-1 text-lg ml-10 mt-2 text-blue-600 hover:bg-gray-700 hover:rounded-md hover:p-1"
            onClick={() => setAllReplies(allReplies === comment.id ? null : comment.id)}
            >{comment.replies.length} reply(s)</button> : null }

          <button className="text-white rounded-md hover:bg-gray-700 hover:rounded-md p-1 px-4 cursor-pointer absolute right-0 mt-1"
          onClick={() => setActiveReply(activeReply === comment.id ? null : comment.id)}
          >Reply</button>
              {allReplies === comment.id && <ShowReply replies={comment.replies} setRefreshComments={setRefreshComments} />}

        </div>
      ))}
    </div>
  )
}

export default ShowComments