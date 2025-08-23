"use client"

import axios from "axios"
import { useEffect, useState } from "react"
import PostComment from "./PostComment"
import ShowComments from "./ShowComments"
import CommentLoader from "./CommentLoader"
import Spinner from "./Spinner"

function Comments({ videoId }: { videoId: any }) {
    const [comments, setComments] = useState([])
    const [showPostComment, setShowPostComment] = useState(false)
    const [refreshComments, setRefreshComments] = useState(false)
    const [loading, setLoading] = useState(false)
    useEffect(() => {
        async function fetchComments() {
            setLoading(true)
            const res = await axios.get(`/api/comments?videoId=${videoId}`, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('jwt')}`
                }
            })
            setComments(res.data.nested)
            setRefreshComments(false)
            setLoading(false)
        }

        fetchComments()
    }, [refreshComments])

    return (
        <div>
            <div>
                <div className="flex justify-between mt-10 px-50">
                <h1 className="text-white font-bold text-lg">Discuss your thoughts and code - </h1>
                <button className="text-white font-bold bg-blue-700 rounded-md px-5 cursor-pointer"
                onClick={() => setShowPostComment(prev => !prev)}
                >{showPostComment ? "Cancel x" : "New +"}</button>
            </div>

            {showPostComment ? <PostComment videoId={videoId} setRefreshComments={setRefreshComments} /> : null}

                <div className="w-3/4 bg-gray-900 mx-auto mt-5 rounded-md text-white p-3">
                {loading ? <CommentLoader /> : comments.length > 0 ? <ShowComments comments={comments} setRefreshComments = {setRefreshComments} loading={loading} /> : <h1>No comments yet, post one!!</h1>}
            </div>
            </div>

        </div>
    )
}

export default Comments