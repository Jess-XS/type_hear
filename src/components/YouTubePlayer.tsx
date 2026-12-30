import { forwardRef, useEffect, useImperativeHandle, useRef } from "react";

declare global {
  interface Window {
    YT?: {
      Player: new (
        element: HTMLElement | string,
        config: {
          videoId: string;
          playerVars?: Record<string, string | number>;
          events?: {
            onReady?: (event: { target: YTPlayerInstance }) => void;
            onStateChange?: (event: { data: number; target: YTPlayerInstance }) => void;
          };
        }
      ) => YTPlayerInstance;
      PlayerState: {
        UNSTARTED: number;
        ENDED: number;
        PLAYING: number;
        PAUSED: number;
        BUFFERING: number;
        CUED: number;
      };
    };
    onYouTubeIframeAPIReady?: () => void;
  }
}

interface YTPlayerInstance {
  loadVideoById: (args: { videoId: string; startSeconds?: number }) => void;
  cueVideoById: (args: { videoId: string; startSeconds?: number }) => void;
  playVideo: () => void;
  pauseVideo: () => void;
  seekTo: (seconds: number, allowSeekAhead?: boolean) => void;
  getCurrentTime: () => number;
  getPlayerState: () => number;
  setPlaybackRate: (rate: number) => void;
  destroy: () => void;
}

export interface YouTubePlayerHandle {
  playSegment: (start: number, end: number) => void;
  togglePlay: () => void;
  pause: () => void;
  setPlaybackRate: (rate: number) => void;
}

interface YouTubePlayerProps {
  videoId: string;
  segmentStart: number;
  segmentEnd: number;
  autoPause: boolean;
  playbackRate: number;
  onPlayingChange: (playing: boolean) => void;
  onReady?: () => void;
}

let apiLoadPromise: Promise<void> | null = null;

function loadYouTubeApi(): Promise<void> {
  if (window.YT?.Player) return Promise.resolve();
  if (apiLoadPromise) return apiLoadPromise;

  apiLoadPromise = new Promise<void>((resolve) => {
    const prev = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      prev?.();
      resolve();
    };

    const existing = document.querySelector('script[src="https://www.youtube.com/iframe_api"]');
    if (!existing) {
      const script = document.createElement("script");
      script.src = "https://www.youtube.com/iframe_api";
      document.head.appendChild(script);
    }
  });

  return apiLoadPromise;
}

export const YouTubePlayer = forwardRef<YouTubePlayerHandle, YouTubePlayerProps>(
  function YouTubePlayer(
    { videoId, segmentStart, segmentEnd, autoPause, playbackRate, onPlayingChange, onReady },
    ref
  ) {
    const containerRef = useRef<HTMLDivElement | null>(null);
    const playerRef = useRef<YTPlayerInstance | null>(null);
    const readyRef = useRef(false);
    const boundsRef = useRef({ start: segmentStart, end: segmentEnd, autoPause });
    const pendingPlayRef = useRef<{ start: number; end: number } | null>(null);

    boundsRef.current = { start: segmentStart, end: segmentEnd, autoPause };

    useImperativeHandle(ref, () => ({
      playSegment(start: number, end: number) {
        boundsRef.current = { ...boundsRef.current, start, end };
        if (!readyRef.current || !playerRef.current) {
          pendingPlayRef.current = { start, end };
          return;
        }
        playerRef.current.seekTo(Math.max(0, start), true);
        playerRef.current.playVideo();
      },
      togglePlay() {
        if (!readyRef.current || !playerRef.current || !window.YT) return;
        const state = playerRef.current.getPlayerState();
        if (state === window.YT.PlayerState.PLAYING) {
          playerRef.current.pauseVideo();
        } else {
          const current = playerRef.current.getCurrentTime();
          if (current >= boundsRef.current.end - 0.15 || current < boundsRef.current.start - 0.5) {
            playerRef.current.seekTo(Math.max(0, boundsRef.current.start), true);
          }
          playerRef.current.playVideo();
        }
      },
      pause() {
        if (!readyRef.current || !playerRef.current) return;
        playerRef.current.pauseVideo();
      },
      setPlaybackRate(rate: number) {
        if (!readyRef.current || !playerRef.current) return;
        playerRef.current.setPlaybackRate(rate);
      },
    }));

    useEffect(() => {
      let cancelled = false;
      readyRef.current = false;

      loadYouTubeApi().then(() => {
        if (cancelled || !containerRef.current || !window.YT) return;

        containerRef.current.innerHTML = "";
        const mountNode = document.createElement("div");
        containerRef.current.appendChild(mountNode);

        const player = new window.YT.Player(mountNode, {
          videoId,
          playerVars: {
            rel: 0,
            modestbranding: 1,
            cc_load_policy: 0,
            iv_load_policy: 3,
            playsinline: 1,
            start: Math.floor(boundsRef.current.start),
          },
          events: {
            onReady: (ev) => {
              if (cancelled) return;
              readyRef.current = true;
              ev.target.setPlaybackRate(playbackRate);
              if (pendingPlayRef.current) {
                ev.target.seekTo(Math.max(0, pendingPlayRef.current.start), true);
                ev.target.playVideo();
                pendingPlayRef.current = null;
              }
              onReady?.();
            },
            onStateChange: (ev) => {
              if (cancelled || !window.YT) return;
              onPlayingChange(ev.data === window.YT.PlayerState.PLAYING);
            },
          },
        });

        playerRef.current = player;
      });

      return () => {
        cancelled = true;
        readyRef.current = false;
        try {
          playerRef.current?.destroy();
        } catch {
          // ignore destroy errors on unmount
        }
        playerRef.current = null;
      };
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [videoId]);

    useEffect(() => {
      if (readyRef.current && playerRef.current) {
        playerRef.current.setPlaybackRate(playbackRate);
      }
    }, [playbackRate]);

    // Auto-pause precisely at the end of the active phrase
    useEffect(() => {
      const interval = window.setInterval(() => {
        if (!readyRef.current || !playerRef.current || !window.YT) return;
        if (!boundsRef.current.autoPause) return;

        const state = playerRef.current.getPlayerState();
        if (state !== window.YT.PlayerState.PLAYING) return;

        const now = playerRef.current.getCurrentTime();
        if (now >= boundsRef.current.end - 0.04) {
          playerRef.current.pauseVideo();
        }
      }, 50);

      return () => window.clearInterval(interval);
    }, []);

    return (
      <div className="player-shell">
        <div ref={containerRef} className="player-frame" />
      </div>
    );
  }
);
