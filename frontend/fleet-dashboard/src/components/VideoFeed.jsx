function VideoFeed(){

 return(

  <div className="video-panel">

   <div className="video-title">
    Live Dashcam Feed
   </div>

   <div className="video-box">

    <iframe
     src="https://www.youtube.com/embed/7HaJArMDKgI"
     title="Dashcam Driving"
     allowFullScreen
    />

   </div>

  </div>

 )

}

export default VideoFeed