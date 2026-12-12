
import { useState } from 'react'
import ReactPlayer from 'react-player'

export default function AsyncVideo({
  src = null,
  className = null,
  loop = true,
  muted = true,
  playsinline = true,
  playing = true,
  altText = ''
}) {
  const [currentSrc, setCurrentSrc] = useState(src || null);

  const nextSrc = src && src !== currentSrc
    ? src : null;

  const handleNextReady = (readySrc) => {
    if (src === readySrc)
      setCurrentSrc(readySrc);
  };

  if (!src) return null;

  return (
    <>
      {currentSrc && (
        <ReactPlayer
          key={currentSrc}
          src={currentSrc}
          className={className}
          title={altText}
          playing={playing}
          muted={muted}
          loop={loop}
          playsinline={playsinline}
        />
      )}

      {nextSrc && (
        <ReactPlayer
          key={nextSrc}
          src={nextSrc}
          className={className}
          title={altText}
          playing={playing}
          muted={muted}
          loop={loop}
          playsinline={playsinline}
          onReady={() => handleNextReady(nextSrc)}
        />
      )}
    </>
  )
}
