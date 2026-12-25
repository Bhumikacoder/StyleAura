
import { useEffect, useRef, useState } from "react";

const VideoSection = () => {
  const VideoRef = useRef(null);
  const [video, setVideo] = useState(null);

  useEffect(() => {
    const fetchVideo = async () => {
      try {
        const res = await fetch("https://styleaura-backend-flqa.onrender.com/api/video");
        const data = await res.json();

        if (data.success) {
          setVideo(data.video);
        }
      } catch (error) {
        console.log(error);
      }
    };

    fetchVideo();
  }, []);

  useEffect(() => {
    if (VideoRef.current) {
      VideoRef.current.playbackRate = 1.35;
    }
  }, [video]);

  if (!video) return null;

  const headingParts = video.heading.trim().split(" ");
  const lastWord = headingParts.pop();

  return (
    <section className="fashion-story-section">
      <div className="container-fluid px-4 px-md-5">
        <div className="fashion-story-heading d-flex flex-column flex-lg-row justify-content-between align-items-lg-end">
          <div>
            <p className="fashion-story-label mb-3">
              <span>✦</span> {video.label}
            </p>

            <h2 className="fashion-story-title mb-0">
              {headingParts.join(" ")} <em>{lastWord}</em>
            </h2>
          </div>

          <p className="fashion-story-description mb-0">
            {video.description}
          </p>
        </div>

        <div className="fashion-video-frame position-relative overflow-hidden">
          <video
            ref={VideoRef}
            className="fashion-video-background position-absolute top-0 start-0 w-100 h-80"
            src={video.videoUrl}
            autoPlay
            muted
            loop
            playsInline
          />

          <div className="fashion-video-shade position-absolute top-0 start-0 w-100 h-100" />

          <div className="fashion-video-copy position-absolute">
            <p className="fashion-video-kicker mb-3">
              {video.kicker}
            </p>

            <h3>{video.videoHeading}</h3>

            <a href={video.buttonLink} className="fashion-video-link">
              {video.buttonText} <span>↗</span>
            </a>
          </div>

          <div className="fashion-video-stamp d-flex align-items-center justify-content-center">
            <span>{video.stamp}</span>
          </div>

          <div className="fashion-video-bottom d-flex justify-content-between align-items-center">
            <span>{video.bottomText}</span>
            <span>{video.slideNumber}</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VideoSection;
