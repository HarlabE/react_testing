import React from "react";
import vid from "./assets/tiny.mp4";

const Video = () => {
  return (
    <div>
      <video src={vid} controls className="vid"></video>
    </div>
  );
};

export default Video;
