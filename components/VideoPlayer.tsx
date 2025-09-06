
import React from 'react';

interface VideoPlayerProps {
  src: string;
  videoRef: React.RefObject<HTMLVideoElement>;
  onTimeUpdate: (time: number) => void;
  onLoadedMetadata: (duration: number) => void;
}

export const VideoPlayer: React.FC<VideoPlayerProps> = ({
  src,
  videoRef,
  onTimeUpdate,
  onLoadedMetadata,
}) => {
  return (
    <div className="bg-black rounded-lg overflow-hidden shadow-2xl">
      <video
        ref={videoRef}
        src={src}
        controls
        width="100%"
        onTimeUpdate={() => onTimeUpdate(videoRef.current?.currentTime || 0)}
        onLoadedMetadata={() => onLoadedMetadata(videoRef.current?.duration || 0)}
        className="w-full aspect-video"
      />
    </div>
  );
};
