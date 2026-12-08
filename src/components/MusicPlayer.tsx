import { Music, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { useState } from 'react';
import type { MusicControls } from '../hooks/useMusic';

interface MusicPlayerProps {
  music: MusicControls;
}

export function MusicPlayer({ music }: MusicPlayerProps) {
  const [showVolume, setShowVolume] = useState(false);

  return (
    <aside
      aria-label="Birthday Music Player"
      className="fixed right-4 bottom-4 z-40 flex flex-col items-end gap-2 sm:right-6 sm:bottom-6"
    >
      {showVolume && !music.isUnavailable && (
        <div className="glass-luxury flex items-center gap-3 rounded-2xl px-4 py-2.5">
          <span className="text-xs font-medium text-[#e6c770]">Vol</span>
          <input
            type="range"
            min={0}
            max={1}
            step={0.05}
            value={music.isMuted ? 0 : music.volume}
            onChange={(e) => music.setVolume(Number(e.target.value))}
            aria-label="Music volume"
            className="h-1.5 w-24 cursor-pointer accent-[#d4af37]"
          />
        </div>
      )}

      <div className="glass-luxury flex items-center gap-2.5 rounded-full px-3.5 py-2 shadow-[0_12px_35px_rgba(0,0,0,0.75)]">
        {/* Animated Visualizer */}
        <div
          aria-hidden="true"
          className="flex h-5 items-end gap-0.5 px-1"
        >
          {music.isUnavailable ? (
            <Music className="h-4 w-4 text-[#9a8e7c]" />
          ) : (
            <>
              <span
                className={`w-0.5 rounded-full bg-[#e6c770] ${
                  music.isPlaying && !music.isMuted ? 'animate-eq-1 h-4' : 'h-1.5 opacity-50'
                }`}
              />
              <span
                className={`w-0.5 rounded-full bg-[#d4af37] ${
                  music.isPlaying && !music.isMuted ? 'animate-eq-2 h-5' : 'h-2.5 opacity-50'
                }`}
              />
              <span
                className={`w-0.5 rounded-full bg-[#f5e2a8] ${
                  music.isPlaying && !music.isMuted ? 'animate-eq-3 h-3.5' : 'h-1.5 opacity-50'
                }`}
              />
              <span
                className={`w-0.5 rounded-full bg-[#d4af37] ${
                  music.isPlaying && !music.isMuted ? 'animate-eq-4 h-4' : 'h-2 opacity-50'
                }`}
              />
            </>
          )}
        </div>

        {/* Status label */}
        <div className="hidden pr-1 sm:block">
          <p className="font-sans-body text-xs font-medium text-[#f5e2a8]">
            {music.isUnavailable
              ? 'No audio file'
              : music.isPlaying
                ? 'Birthday Music'
                : 'Music Paused'}
          </p>
        </div>

        {/* Play / Pause */}
        <button
          type="button"
          onClick={() => void music.togglePlay()}
          disabled={music.isUnavailable}
          aria-label={music.isPlaying ? 'Pause music' : 'Play music'}
          title={
            music.isUnavailable
              ? 'Add /public/audio/birthday-music.mp3 to enable music'
              : music.isPlaying
                ? 'Pause'
                : 'Play'
          }
          className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#d4af37]/45 bg-[#d4af37]/15 text-[#f5e2a8] transition hover:bg-[#d4af37]/30 disabled:cursor-not-allowed disabled:opacity-45"
        >
          {music.isPlaying ? (
            <Pause className="h-3.5 w-3.5" />
          ) : (
            <Play className="h-3.5 w-3.5 translate-x-[0.5px]" />
          )}
        </button>

        {/* Mute / Unmute */}
        <button
          type="button"
          onClick={music.toggleMute}
          disabled={music.isUnavailable}
          aria-label={music.isMuted ? 'Unmute music' : 'Mute music'}
          className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#d4af37]/30 text-[#e6c770] transition hover:bg-[#d4af37]/20 disabled:cursor-not-allowed disabled:opacity-45"
        >
          {music.isMuted ? (
            <VolumeX className="h-3.5 w-3.5" />
          ) : (
            <Volume2 className="h-3.5 w-3.5" />
          )}
        </button>

        {/* Volume Slider Toggle */}
        {!music.isUnavailable && (
          <button
            type="button"
            onClick={() => setShowVolume((prev) => !prev)}
            aria-label="Toggle volume slider"
            className="cursor-pointer rounded-full px-1.5 py-1 text-[10px] font-semibold tracking-wider text-[#c8bca8] uppercase transition hover:text-[#f5e2a8]"
          >
            {Math.round((music.isMuted ? 0 : music.volume) * 100)}%
          </button>
        )}
      </div>
    </aside>
  );
}
