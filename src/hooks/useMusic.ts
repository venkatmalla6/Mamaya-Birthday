import { useCallback, useEffect, useRef, useState } from 'react';
import { BIRTHDAY_CONFIG } from '../data/birthdayContent';

const MUTE_STORAGE_KEY = 'ganesh_mamaya_music_muted';

export interface MusicControls {
  isPlaying: boolean;
  isMuted: boolean;
  volume: number;
  isUnavailable: boolean;
  hasInteracted: boolean;
  play: () => Promise<void>;
  pause: () => void;
  togglePlay: () => Promise<void>;
  toggleMute: () => void;
  setVolume: (vol: number) => void;
}

export function useMusic(src: string = BIRTHDAY_CONFIG.musicPath): MusicControls {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isUnavailable, setIsUnavailable] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [volume, setVolumeState] = useState(0.65);
  const [isMuted, setIsMuted] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem(MUTE_STORAGE_KEY) === 'true';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    const audio = new Audio(src);
    audio.loop = true;
    audio.preload = 'metadata';
    audio.volume = volume;
    audio.muted = isMuted;
    audioRef.current = audio;

    const handleEnded = () => setIsPlaying(false);
    const handlePause = () => setIsPlaying(false);
    const handlePlay = () => {
      setIsPlaying(true);
      setIsUnavailable(false);
    };
    const handleError = () => {
      setIsUnavailable(true);
      setIsPlaying(false);
    };

    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('pause', handlePause);
    audio.addEventListener('play', handlePlay);
    audio.addEventListener('error', handleError);

    return () => {
      audio.pause();
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('pause', handlePause);
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('error', handleError);
      audioRef.current = null;
    };
    // Intentionally initialize audio element once per src
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [src]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.muted = isMuted;
    }
    try {
      sessionStorage.setItem(MUTE_STORAGE_KEY, String(isMuted));
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, [isMuted]);

  const play = useCallback(async () => {
    setHasInteracted(true);
    const audio = audioRef.current;
    if (!audio || isUnavailable) return;

    try {
      await audio.play();
      setIsPlaying(true);
    } catch {
      // Browser blocked autoplay or file cannot be decoded yet
      if (audio.error) {
        setIsUnavailable(true);
      }
      setIsPlaying(false);
    }
  }, [isUnavailable]);

  const pause = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.pause();
    setIsPlaying(false);
  }, []);

  const togglePlay = useCallback(async () => {
    if (isPlaying) {
      pause();
    } else {
      await play();
    }
  }, [isPlaying, pause, play]);

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => !prev);
  }, []);

  const setVolume = useCallback((vol: number) => {
    const clamped = Math.max(0, Math.min(1, vol));
    setVolumeState(clamped);
    if (clamped > 0 && isMuted) {
      setIsMuted(false);
    }
  }, [isMuted]);

  return {
    isPlaying,
    isMuted,
    volume,
    isUnavailable,
    hasInteracted,
    play,
    pause,
    togglePlay,
    toggleMute,
    setVolume,
  };
}
