
import { useEffect, useRef, useState } from 'react'
import {
  Heart,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Volume2,
} from 'lucide-react'

function formatTime(seconds) {
  if (!Number.isFinite(seconds)) return '0:00'

  const mins = Math.floor(seconds / 60)
  const secs = Math.floor(seconds % 60)

  return `${mins}:${String(secs).padStart(2, '0')}`
}

function PlayerBar({ tracks, activeTrack, onTrackChange, playSignal }) {
  const audioRef = useRef(null)
  const firstRender = useRef(true)

  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(0.8)
  const [error, setError] = useState('')

  // Start a selected song when the user chooses a track.
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false
      return
    }

    const audio = audioRef.current

    if (!activeTrack?.audioSrc || !audio) {
      setIsPlaying(false)
      setError('Add an audio file to play this track.')
      return
    }

    setError('')
    setCurrentTime(0)
    audio.load()

    audio.play()
      .then(() => setIsPlaying(true))
      .catch(() => {
        setIsPlaying(false)
        setError('Could not play this file. Check that the MP3 exists.')
      })
  }, [activeTrack, playSignal])

  // Keep the volume control connected to the audio element.
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume
    }
  }, [volume])

  function togglePlay() {
    const audio = audioRef.current

    if (!audio || !activeTrack?.audioSrc) {
      setError('Add an audio file to play this track.')
      return
    }

    if (audio.paused) {
      audio.play()
        .then(() => {
          setIsPlaying(true)
          setError('')
        })
        .catch(() => {
          setError('Could not play this audio file.')
        })
    } else {
      audio.pause()
      setIsPlaying(false)
    }
  }

  function changeTrack(direction) {
    const currentIndex = tracks.findIndex(
      track => track.title === activeTrack?.title
    )

    const nextIndex =
      (currentIndex + direction + tracks.length) % tracks.length

    onTrackChange(tracks[nextIndex])
  }

  function seek(event) {
    const audio = audioRef.current
    if (!audio || !duration) return

    const newTime = Number(event.target.value)
    audio.currentTime = newTime
    setCurrentTime(newTime)
  }

  return (
    <footer className="player-bar">
      <audio
        ref={audioRef}
        src={activeTrack?.audioSrc}
        preload="metadata"
        onTimeUpdate={() => {
          setCurrentTime(audioRef.current.currentTime)
        }}
        onLoadedMetadata={() => {
          setDuration(audioRef.current.duration)
        }}
        onEnded={() => changeTrack(1)}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onError={() => {
          setIsPlaying(false)
          setError('Audio file not found. Check public/audio/.')
        }}
      />

      <div className="now-playing">
        <div className={`artwork ${activeTrack?.color || 'cover-one'} artwork-small`}>
          <span className="artwork-orb" />
          <span className="artwork-lines" />
        </div>

        <div className="now-meta">
          <strong>{activeTrack?.title || 'Select a track'}</strong>
          <span>{activeTrack?.artist || 'Melora'}</span>
        </div>

        <button className="icon-button like-button" aria-label="Like track">
          <Heart size={17} />
        </button>
      </div>

      <div className="player-center">
        <div className="player-controls">
          <button
            className="player-icon"
            onClick={() => changeTrack(-1)}
            aria-label="Previous track"
          >
            <SkipBack size={17} fill="currentColor" />
          </button>

          <button
            className="play-button"
            onClick={togglePlay}
            aria-label={isPlaying ? 'Pause' : 'Play'}
          >
            {isPlaying
              ? <Pause size={17} fill="currentColor" />
              : <Play size={17} fill="currentColor" />}
          </button>

          <button
            className="player-icon"
            onClick={() => changeTrack(1)}
            aria-label="Next track"
          >
            <SkipForward size={17} fill="currentColor" />
          </button>
        </div>

        <div className="progress-row">
          <span>{formatTime(currentTime)}</span>

          <input
            className="progress-slider"
            type="range"
            min="0"
            max={duration || 0}
            step="0.1"
            value={Math.min(currentTime, duration || 0)}
            onChange={seek}
            aria-label="Track progress"
          />

          <span>{formatTime(duration)}</span>
        </div>
        {error && <span className="player-error">{error}</span>}
      </div>

      <div className="player-extra">
        <Volume2 size={17} />

        <input
          className="volume-slider"
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={volume}
          onChange={event => setVolume(Number(event.target.value))}
          aria-label="Volume"
        />
      </div>
    </footer>
  )
}

export default PlayerBar

