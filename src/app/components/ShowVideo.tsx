import Loader from "./Loader"

function ShowVideo({videoData, setShowComments, loading}: {videoData: any, setShowComments: any, loading: any}) {
  return (
    <div>
      {loading ? <Loader /> : <div className="flex justify-center items-center gap-10">
        <div>
            <img src={videoData.thumbnail} alt="" className="w-100 rounded-md"/>
        </div>
        <div className="flex flex-col">
            <h1 className="text-white text-2xl font-bold">{videoData.title}</h1>
            {videoData.title ? <h1 className="text-white text-2xl font-bold">Channel - {videoData.channel}</h1> : null}
            {videoData.title ? <button className="bg-blue-700 p-1 text-white font-semibold rounded-md px-10 self-center mt-10 cursor-pointer"
            onClick={() => setShowComments((prev: any) => !prev)}
            >Discuss</button> : null}
        </div>
    </div> }
    </div>
  )
}

export default ShowVideo