import { useState, useEffect, useRef } from 'react'
import { ConvertTime, IsEmpty } from '../functions/Utils'
import styles from '../assets/scss/player.module.scss'
import AsyncVideo from './AsyncVideo.jsx'
import AsyncImage from './AsyncImage.jsx'

export function UpdatePercentage(elapsed = 0, total = 0) {
  elapsed = Number(elapsed) || 0;
  total = Number(total) || 0;

  if (total <= 0) return 0;

  return Math.min(100, Math.max(0, (elapsed * 100) / total));
}


export function ProgressBar({
  isCircular = false,
  onBackground = false,
  showPointer = false,
  isPaused = false,
  duration = {
    elapsed: 0,
    total: 0
  },
  children = null
}) {
  const currentElapsed = Number(duration?.elapsed) || 0;
  const currentTotal = Number(duration?.total) || 0;

  const officialProgress = UpdatePercentage(
    currentElapsed,
    currentTotal
  );

  const [displayProgress, setDisplayProgress] = useState(officialProgress);

  const stateRef = useRef({
    elapsed: currentElapsed,
    total: currentTotal,
    lastUpdate: 0
  });

  useEffect(() => {
    stateRef.current = {
      elapsed: currentElapsed,
      total: currentTotal,
      lastUpdate: performance.now()
    };

    let animationFrameId;

    const tick = () => {
      const now = performance.now();
      const state = stateRef.current;

      let elapsed = state.elapsed;

      if (!isPaused && state.total > 0) {
        const timePassed = (now - state.lastUpdate) / 1000;
        elapsed = Math.min(state.elapsed + timePassed, state.total);
      }

      const progress = UpdatePercentage(elapsed, state.total);

      setDisplayProgress(progress);

      if (!isPaused && state.total > 0 && elapsed < state.total) {
        animationFrameId = requestAnimationFrame(tick);
      }
    };

    animationFrameId = requestAnimationFrame(tick);

    return () => {
      if (animationFrameId)
        cancelAnimationFrame(animationFrameId);
    };
  }, [currentElapsed, currentTotal, isPaused]);

  if (isCircular) {
    const radius = 48;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset =
      circumference - (displayProgress / 100) * circumference;

    return (
      <div className={styles?.music_progress_bar_circular}>
        <svg viewBox="0 0 100 100">
          <circle
            className={styles?.bg_circle}
            cx="50"
            cy="50"
            r={radius}
          />
          <circle
            className={styles?.fill_circle}
            cx="50"
            cy="50"
            r={radius}
            style={{
              strokeDasharray: circumference,
              strokeDashoffset
            }}
          />
        </svg>

        {children}
      </div>
    );
  }

  const baseClasses = [
    styles?.music_progress_bar,
    onBackground && styles?.on_background
  ].filter(Boolean).join(' ');

  const fillClasses = [
    styles?.music_progress_bar_fill,
    showPointer && styles?.with_pointer
  ].filter(Boolean).join(' ');

  return (
    <div className={baseClasses}>
      <div
        className={fillClasses}
        style={{ width: `${displayProgress}%` }}
      >
        {children}
      </div>
    </div>
  );
}


export function Equalizer({ size = 0 }) {
  let waves = [];

  if (size <= 0)
    return null;

  if (size > 40)
    size = 40;

  if (size < 4)
    size = 4;

  for (let i = 0; i < size; i++)
    waves.push(i);


  return (
    <div className={styles?.player_equalizer}>
      {waves.map(index => (
        <div key={index} className={styles?.waveform} />
      ))}
    </div>
  )
}

export function MusicTimes({
  align = 'default',
  remainingTime = false,
  duration = {
    remaining: 0,
    elapsed: 0,
    total: 0
  },
  children = null
}) {

  const targetEnd = remainingTime ? duration?.remaining : duration?.total;

  const [display, setDisplay] = useState({
    elapsed: duration?.elapsed || 0,
    end: targetEnd || 0
  });

  useEffect(() => {
    const targetElapsed = duration?.elapsed || 0;
    const targetTotal = targetEnd || 0;

    const timer = setInterval(() => {
      setDisplay(prev => {
        const diffElapsed = targetElapsed - prev.elapsed;
        const diffEnd = targetTotal - prev.end;

        if (Math.abs(diffElapsed) <= 2 && Math.abs(diffEnd) <= 2) {
          clearInterval(timer);
          return { elapsed: targetElapsed, end: targetTotal }
        }

        return {
          elapsed: Math.round(prev.elapsed + diffElapsed * 0.25),
          end: Math.round(prev.end + diffEnd * 0.25)
        }
      })
    }, 25);

    return () => clearInterval(timer);
  }, [duration?.elapsed, targetEnd]);
  
  const classes = [
    styles?.music_time_values,
    align === 'left' && styles?.left,
    align === 'right' && styles?.right,
    align === 'center' && styles?.centered
  ].filter(Boolean).join(' ');

  return (
    <div className={classes}>
      <span id={styles?.music_time_elapsed}>{ConvertTime(display?.elapsed)}</span>
      {children}
      <span id={styles?.music_time_total}>{ConvertTime(display?.end)}</span>
    </div>
  )
}

export function MusicTimesWithEqualizer({ hideTimes = false, equalizer = null, ...props }) {
  const { align = 'default' } = props;

  const isCenterAlign = (align === 'center');
  const halfEqualizerSize = Math.round(equalizer?.props?.size / 2);

  if (hideTimes)
    return (
      <div className={styles?.feature}>
        {equalizer}
      </div>
    );

  return (
    <div className={styles?.feature}>
      {align === 'right' && equalizer}
      {isCenterAlign && (<Equalizer size={halfEqualizerSize} />)}
      <MusicTimes {...props}>
        {align === 'default' && equalizer}
      </MusicTimes>
      {align === 'left' && equalizer}
      {isCenterAlign && (<Equalizer size={halfEqualizerSize} />)}
    </div>
  )
}

export function MusicTimesWithProgressBar({ hideTimes = false, progressBar = null, ...props }) {
  const {
    align = 'default'
  } = props;

  const containerRef = useRef(null);
  const [featureWidth, setFeatureWidth] = useState(0);

  useEffect(() => {
    if (!containerRef.current) return;

    const resizeObserver = new ResizeObserver((entries) => {
      for (let entry of entries)
        setFeatureWidth(entry.contentRect.width);
    });

    resizeObserver.observe(containerRef.current);
    return () => resizeObserver.disconnect();
  }, []);

  if (align === 'center') {
    const musicTimesComponent = !hideTimes && (
      <MusicTimes {...props} />
    )

    return progressBar ? (
      <div ref={containerRef} className={styles?.feature} style={{ '--feature-width': `${featureWidth}px` }}>
        {musicTimesComponent}
        <ProgressBar onBackground={true} {...progressBar?.props}>
          {musicTimesComponent}
        </ProgressBar>
      </div>
    ) : (
      <div className={styles?.feature}>
        {musicTimesComponent}
      </div>
    )
  }

  if (hideTimes)
    return (
      <div className={styles?.feature}>
        {progressBar}
      </div>
    );

  return (
    <div className={styles?.feature}>
      {align === 'right' && progressBar}
      <MusicTimes {...props}>
        {align === 'default' && progressBar}
      </MusicTimes>
      {align === 'left' && progressBar}
    </div>
  )
}

export function Scroll(props) {
  const { children, timer, ...inline } = props;

  const [scrolled, setScrolled] = useState(false);
  const [scroll, setScroll] = useState(0);

  const element = useRef(null);

  useEffect(() => {
    if (!element?.current) return;

    const interval = setInterval(() => setScrolled(prev => !prev), timer * 1000);

    if (scrolled) {
      const overflow = element?.current?.scrollWidth - element?.current?.offsetWidth;

      return () => {
        setScroll(overflow);
        clearInterval(interval);
      }
    }

    return () => {
      setScroll(0);
      clearInterval(interval);
    }
  }, [timer, scrolled]);

  return (
    <span ref={element} {...inline} style={{
      'transform': !scrolled
        ? `translateX(-${(scroll)}px)`
        : `translateX(0)`
    }}>
      {children}
    </span>
  )
}

// export function MusicInfo({ children }) {
//   return (
//     <div className={styles?.music_info_mask}>
//       {children}
//     </div>
//   )
// }

export function MusicInfo({ children, delay = 0 }) {
  const currentText = children?.props?.children ?? children;

  const [state, setState] = useState({
    currentText,
    currentNode: children,
    previousNode: null,
    isChanging: false
  });

  if (currentText !== state.currentText) {
    setState({
      currentText,
      currentNode: children,
      previousNode: state.currentNode,
      isChanging: true
    })
  }

  useEffect(() => {
    if (!state.isChanging) return;

    const timer = setTimeout(() => {
      setState((prev) => ({
        ...prev,
        previousNode: null,
        isChanging: false
      }))
    }, 450 + delay);

    return () => clearTimeout(timer);
  }, [state.isChanging, state.currentText, delay]);

  return (
    <div className={styles.music_info_mask}>
      {state.isChanging && state.previousNode && (
        <div className={`${styles.slot} ${styles.exiting}`}
          style={{ animationDelay: `${delay}ms` }}
          aria-hidden="true">
          {state.previousNode}
        </div>
      )}

      <div key={state.currentText}
        className={`${styles.slot} ${state.isChanging ? styles.entering : ''}`}
        style={{ animationDelay: `${delay}ms` }}>
        {state.currentNode}
      </div>
    </div>
  )
}

export function PlayerInfos({ children, inverted = false, align = 'left' }) {
  const style = [
    styles?.music_infos,
    inverted && styles?.inverted,
    align === 'center' && styles?.centered,
    align === 'right' && styles?.right
  ].filter(Boolean).join(' ');

  return (
    <div className={style}>
      {children}
    </div>
  )
}

export function MusicAlbumArt({
  albumImage = null,
  albumAnimated = null,
  platformIcon = null,
  animated = false,
  playAnimation = true,
  showPlatform = false,
  altText = ''
}) {
  if (!albumImage && !albumAnimated)
    return null;

  const isAnimatedValid = Boolean(animated) && !IsEmpty(albumAnimated);

  return (
    <div className={styles?.music_album_art}>
      {showPlatform && platformIcon && (
        <Streaming pathIcon={platformIcon} />
      )}
      <figure>
        <AsyncImage src={albumImage} alt={altText} />
      </figure>
      {isAnimatedValid && (
        <div className={styles?.music_album_animated_container}>
          <AsyncVideo playing={playAnimation}
            className={styles?.music_album_animated}
            altText={altText} src={albumAnimated} />
        </div>
      )}
    </div>
  )
}

export function Vinyl(props) {
  const {
    alwaysStopped = false,
    isPlaying = false,
    albumImage = null,
    altText = '',
    ...inline
  } = props;

  if (!albumImage)
    return null;

  const style = [
    styles?.vinyl,
    alwaysStopped && styles?.not_roll,
    isPlaying && styles?.playing
  ].filter(Boolean).join(' ');

  return (
    <div {...inline} className={style}>
      <div className={styles?.vinyl_body}>
        <div className={styles?.vinyl_grooves} />
        <div className={styles?.vinyl_label}>
          <AsyncImage src={albumImage} alt={altText} />
          <div className={styles?.vinyl_center_hole} />
        </div>
      </div>
    </div>
  )
}

export function MusicAlbumBackground({ noBlur = false, albumImage = null, altText = '' }) {
  const style = [
    styles?.music_album_art,
    noBlur && styles?.no_blur
  ].filter(Boolean).join(' ');

  return (
    <figure className={styles?.music_album_blur_container}>
      <AsyncImage className={style} src={albumImage} alt={altText} />
    </figure>
  )
}

export function Streaming({ pathIcon = null }) {
  if (!pathIcon)
    return null;

  return (
    <div className={styles?.music_platform_icon}>
      <figure>
        <AsyncImage src={pathIcon} />
      </figure>
    </div>
  )
}
