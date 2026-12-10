import { useCallback, useEffect, useRef, useState } from 'react'

interface UseScrollVideoScrubOptions {
  enabled?: boolean
  /** Fraction of the video duration to scrub from (0..1) */
  startRatio?: number
  /** Fraction of the video duration to scrub to (0..1) */
  endRatio?: number
  /** Minimum ms between actual video.currentTime writes to prevent decoder thrashing */
  minSeekIntervalMs?: number
}

export function useScrollVideoScrub({
  enabled = true,
  startRatio = 0,
  endRatio = 0.99,
  minSeekIntervalMs = 28,
}: UseScrollVideoScrubOptions = {}) {
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const durationRef = useRef<number>(0)
  const targetProgressRef = useRef<number>(0)
  const smoothedTimeRef = useRef<number>(0)
  const lastSeekTimestampRef = useRef<number>(0)
  const rafIdRef = useRef<number | null>(null)
  const activeRef = useRef<boolean>(false)

  const [isReady, setIsReady] = useState(false)
  const [hasError, setHasError] = useState(false)

  const stopLoop = useCallback(() => {
    activeRef.current = false
    if (rafIdRef.current !== null) {
      cancelAnimationFrame(rafIdRef.current)
      rafIdRef.current = null
    }
  }, [])

  const tick = useCallback(
    function loop(now: number) {
      const video = videoRef.current
      const duration = durationRef.current
      if (!video || !duration || !enabled || hasError) {
        stopLoop()
        return
      }

      const clampedProgress = Math.max(0, Math.min(1, targetProgressRef.current))
      const targetTime =
        duration * (startRatio + clampedProgress * (endRatio - startRatio))

      // Smooth interpolation for fluid scrubbing in both directions
      const diff = targetTime - smoothedTimeRef.current
      if (Math.abs(diff) < 0.004) {
        smoothedTimeRef.current = targetTime
      } else {
        smoothedTimeRef.current += diff * 0.22
      }

      const seekDelta = Math.abs(video.currentTime - smoothedTimeRef.current)
      const canSeekNow =
        !video.seeking &&
        video.readyState >= 2 &&
        now - lastSeekTimestampRef.current >= minSeekIntervalMs &&
        seekDelta >= 0.016

      if (canSeekNow) {
        try {
          video.currentTime = Math.max(0, Math.min(duration - 0.04, smoothedTimeRef.current))
          lastSeekTimestampRef.current = now
        } catch {
          // Ignore transient InvalidStateError during initial buffering
        }
      }

      if (Math.abs(targetTime - smoothedTimeRef.current) > 0.004 || seekDelta >= 0.018) {
        rafIdRef.current = requestAnimationFrame(loop)
      } else {
        activeRef.current = false
        rafIdRef.current = null
      }
    },
    [enabled, endRatio, hasError, minSeekIntervalMs, startRatio, stopLoop],
  )

  const setProgress = useCallback(
    (progress: number) => {
      targetProgressRef.current = Math.max(0, Math.min(1, progress))
      if (!enabled || hasError || !durationRef.current) return
      if (!activeRef.current) {
        activeRef.current = true
        rafIdRef.current = requestAnimationFrame(tick)
      }
    },
    [enabled, hasError, tick],
  )

  useEffect(() => {
    const video = videoRef.current
    if (!video || !enabled) return

    let cancelled = false

    const primeMetadata = () => {
      if (cancelled) return
      if (Number.isFinite(video.duration) && video.duration > 0) {
        durationRef.current = video.duration
        setIsReady(true)

        // Safely prime frame decoding on muted inline video
        const playAttempt = video.play()
        if (playAttempt && typeof playAttempt.then === 'function') {
          playAttempt
            .then(() => {
              if (!cancelled) {
                video.pause()
                const initialTime =
                  video.duration *
                  (startRatio + targetProgressRef.current * (endRatio - startRatio))
                smoothedTimeRef.current = initialTime
                try {
                  video.currentTime = initialTime
                } catch {
                  // Ignore if not yet seekable
                }
              }
            })
            .catch(() => {
              // Autoplay blocked on restricted devices; fall back gracefully to currentTime seek or static image
              if (!cancelled) {
                video.pause()
              }
            })
        }
      }
    }

    const onError = () => {
      if (!cancelled) {
        setHasError(true)
        stopLoop()
      }
    }

    if (video.readyState >= 1) {
      primeMetadata()
    }

    video.addEventListener('loadedmetadata', primeMetadata)
    video.addEventListener('canplay', primeMetadata)
    video.addEventListener('error', onError)

    return () => {
      cancelled = true
      stopLoop()
      video.removeEventListener('loadedmetadata', primeMetadata)
      video.removeEventListener('canplay', primeMetadata)
      video.removeEventListener('error', onError)
    }
  }, [enabled, endRatio, startRatio, stopLoop])

  return {
    videoRef,
    isReady,
    hasError,
    setProgress,
  }
}
