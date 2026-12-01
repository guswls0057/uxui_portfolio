import { useEffect, useRef } from 'react';

function VideoPlayer({
  src,
  autoPlay = true,
  controls = false,
  loop,
  muted,
  playsInline = true,
  preload = 'metadata',
  poster,
  className = '',
  ...rest
}) {
  const videoRef = useRef(null);

  const shouldMute = muted ?? autoPlay;
  const shouldLoop = loop ?? autoPlay;

  useEffect(() => {
    const videoEl = videoRef.current;
    if (!videoEl) return;

    if (shouldMute) {
      videoEl.defaultMuted = true;
      videoEl.muted = true;
    }
  }, [shouldMute]);

  return (
    <video
      ref={videoRef}
      src={src}
      autoPlay={autoPlay}
      muted={shouldMute}
      loop={shouldLoop}
      playsInline={playsInline}
      controls={controls}
      preload={preload}
      poster={poster}
      className={className}
      {...rest}
    />
  );
}

export default VideoPlayer;
