
import { useEffect, useRef, useState } from 'react'
import {
  AudioLines, Bell, Compass, Disc3, Heart, Home,
  Library, ListMusic, MoreHorizontal, Pause, Play, Plus,
  Radio, Search, SkipBack, SkipForward, SlidersHorizontal,
  Sparkles, Volume2, Waves
} from 'lucide-react'

const tracks = [
  {
    title: 'The Wild Theme',
    artist: 'Sai Abhyankkar',
    genre: 'Soundtrack',
    time: '3:17',
    color: 'cover-one',
    audioSrc: '/Melora/audio/The%20Wild%20Theme.mp3.mp3'
  },
  {
    title: 'Slow Motion',
    artist: 'juniper skies',
    genre: 'Lo-fi',
    time: '2:58',
    color: 'cover-two'
  },
  {
    title: 'Blue Hour',
    artist: 'NOVA LANE',
    genre: 'Indie electronic',
    time: '4:16',
    color: 'cover-three'
  },
  {
    title: 'Somewhere, Softly',
    artist: 'Mira Sol',
    genre: 'Bedroom pop',
    time: '3:31',
    color: 'cover-four'
  }
]

const navGroups = [
  {
    label: 'DISCOVER',
    items: [
      { icon: Home, name: 'Home' },
      { icon: Compass, name: 'Explore' },
      { icon: Radio, name: 'Radio' }
    ]
  },
  {
    label: 'YOUR LIBRARY',
    items: [
      { icon: ListMusic, name: 'Your playlists' },
      { icon: Heart, name: 'Liked songs' },
      { icon: Disc3, name: 'Recently played' }
    ]
  }
]

function Artwork({ variant = 'cover-one', small = false }) {
  return (
    <div className={`artwork ${variant} ${small ? 'artwork-small' : ''}`}>
      <span className="artwork-orb" />
      <span className="artwork-lines" />
    </div>
  )
}

function formatTime(seconds) {
  if (!Number.isFinite(seconds)) return '0:00'
  const mins = Math.floor(seconds / 60)
  const secs = Math.floor(seconds % 60)
  return `${mins}:${String(secs).padStart(2, '0')}`
}

function App() {
  const audioRef = useRef(null)

  const [activeNav, setActiveNav] = useState('Home')
  const [activeTrack, setActiveTrack] = useState(tracks[0])
  const [playing, setPlaying] = useState(false)
  const [query, setQuery] = useState('')
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(0.8)
  const [playRequest, setPlayRequest] = useState(0)
  const [audioError, setAudioError] = useState('')

  const playTrack = (track) => {
    if (!track.audioSrc) {
      setAudioError('This demo track does not have an audio file yet.')
      return
    }

    setActiveTrack(track)
    setAudioError('')
    setPlayRequest(value => value + 1)
  }

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    audio.volume = volume
  }, [volume])

  useEffect(() => {
    const audio = audioRef.current
    if (!audio || !activeTrack.audioSrc) return

    audio.load()

    audio.play()
      .then(() => {
        setPlaying(true)
        setAudioError('')
      })
      .catch(() => {
        setPlaying(false)
        setAudioError('Unable to play this audio. Please check the MP3 file.')
      })
  }, [activeTrack, playRequest])

  const togglePlay = () => {
    const audio = audioRef.current
    if (!audio || !activeTrack.audioSrc) return

    if (audio.paused) {
      audio.play()
        .then(() => setPlaying(true))
        .catch(() => setAudioError('Audio could not be played.'))
    } else {
      audio.pause()
      setPlaying(false)
    }
  }

  const playNext = () => {
    const availableTracks = tracks.filter(track => track.audioSrc)
    const index = availableTracks.findIndex(track => track.title === activeTrack.title)
    const next = availableTracks[(index + 1) % availableTracks.length]
    if (next) playTrack(next)
  }

  const playPrevious = () => {
    const availableTracks = tracks.filter(track => track.audioSrc)
    const index = availableTracks.findIndex(track => track.title === activeTrack.title)
    const previous = availableTracks[
      (index - 1 + availableTracks.length) % availableTracks.length
    ]
    if (previous) playTrack(previous)
  }

  const seekAudio = (event) => {
    const value = Number(event.target.value)
    if (audioRef.current) {
      audioRef.current.currentTime = value
      setCurrentTime(value)
    }
  }

  const filteredTracks = tracks.filter(track =>
    `${track.title} ${track.artist} ${track.genre}`
      .toLowerCase()
      .includes(query.toLowerCase())
  )

  return (
    <div className="app-shell">
      <audio
        ref={audioRef}
        src={activeTrack.audioSrc}
        preload="metadata"
        onTimeUpdate={event => setCurrentTime(event.target.currentTime)}
        onLoadedMetadata={event => setDuration(event.target.duration)}
        onEnded={playNext}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => setAudioError('Audio file could not be loaded.')}
      />

      <aside className="sidebar">
        <a className="brand" href="#" onClick={() => setActiveNav('Home')}>
          <span className="brand-mark">
            <Waves size={21} strokeWidth={2.3} />
          </span>
          <span>melora</span>
        </a>

        <div className="sidebar-scroll">
          {navGroups.map(group => (
            <div className="nav-group" key={group.label}>
              <p className="nav-label">{group.label}</p>

              {group.items.map(({ icon: Icon, name }) => (
                <button
                  className={`nav-item ${activeNav === name ? 'active' : ''}`}
                  key={name}
                  onClick={() => setActiveNav(name)}
                >
                  <Icon size={18} strokeWidth={1.8} />
                  <span>{name}</span>
                </button>
              ))}
            </div>
          ))}

          <div className="playlist-heading">
            <p className="nav-label">PLAYLISTS</p>
            <button className="icon-button tiny" aria-label="Add playlist">
              <Plus size={16} />
            </button>
          </div>

          <button className="nav-item muted-item">
            <span className="playlist-dot lavender" />
            Late night thoughts
          </button>
          <button className="nav-item muted-item">
            <span className="playlist-dot peach" />
            Soft focus
          </button>
          <button className="nav-item muted-item">
            <span className="playlist-dot mint" />
            On repeat
          </button>
        </div>

        <div className="sidebar-bottom">
          <div className="profile-row">
            <div className="avatar">Y</div>
            <div>
              <strong>Your space</strong>
              <span>Free listener</span>
            </div>
            <MoreHorizontal size={18} className="profile-more" />
          </div>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <div className="search-wrap">
            <Search size={17} />
            <input
              value={query}
              onChange={event => setQuery(event.target.value)}
              placeholder="Search songs, artists, moods..."
              aria-label="Search music"
            />
            <kbd>⌘ K</kbd>
          </div>

          <div className="topbar-actions">
            <button className="icon-button" aria-label="Filters">
              <SlidersHorizontal size={18} />
            </button>
            <button className="icon-button notification" aria-label="Notifications">
              <Bell size={18} />
              <i />
            </button>
            <div className="top-avatar">M</div>
          </div>
        </header>

        <div className="content-scroll">
          <section className="hero">
            <div className="hero-glow glow-a" />
            <div className="hero-glow glow-b" />

            <div className="hero-copy">
              <div className="eyebrow">
                <Sparkles size={13} />
                A LITTLE DIFFERENT. A LOT MORE YOU.
              </div>

              <h1>
                Sound finds<br />
                its way <em>to you.</em>
              </h1>

              <p>
                A home for the songs you haven't discovered yet.<br className="desktop-break" />
                Independent voices, unexpected feelings.
              </p>

              <button
                className="primary-button"
                onClick={() => {
                  setActiveNav('Explore')
                  playTrack(tracks[0])
                }}
              >
                Explore your sound <span>↗</span>
              </button>
            </div>

            <div className="hero-art" aria-hidden="true">
              <div className="hero-ring ring-one" />
              <div className="hero-ring ring-two" />
              <div className="hero-disc">
                <div className="disc-center" />
              </div>
              <div className="floating-note note-one">♪</div>
              <div className="floating-note note-two">♫</div>
            </div>

            <div className="hero-index">01 <span>/</span> 03</div>
          </section>

          <section className="section-block">
            <div className="section-heading">
              <div>
                <p className="section-kicker">A GOOD PLACE TO START</p>
                <h2>Made for this moment</h2>
              </div>
              <button
                className="text-button"
                onClick={() => setActiveNav('Explore')}
              >
                See all <span>↗</span>
              </button>
            </div>

            <div className="mood-grid">
              <button className="mood-card mood-lilac" onClick={() => playTrack(tracks[0])}>
                <span className="mood-number">01 / MOOD</span>
                <span className="mood-symbol">☾</span>
                <strong>After hours</strong>
                <small>For the in-between</small>
              </button>

              <button className="mood-card mood-blue" onClick={() => playTrack(tracks[0])}>
                <span className="mood-number">02 / MOOD</span>
                <span className="mood-symbol">〰</span>
                <strong>Head in clouds</strong>
                <small>Float a little higher</small>
              </button>

              <button className="mood-card mood-peach" onClick={() => playTrack(tracks[0])}>
                <span className="mood-number">03 / MOOD</span>
                <span className="mood-symbol">✳</span>
                <strong>Soft focus</strong>
                <small>Let the world slow down</small>
              </button>
            </div>
          </section>

          <section className="section-block tracks-section">
            <div className="section-heading">
              <div>
                <p className="section-kicker">FRESH FROM THE UNDERGROUND</p>
                <h2>Quietly making waves</h2>
              </div>
              <button
                className="text-button"
                onClick={() => setActiveNav('Explore')}
              >
                View collection <span>↗</span>
              </button>
            </div>

            <div className="track-list">
              {filteredTracks.map((track, index) => (
                <button
                  className={`track-row ${activeTrack.title === track.title ? 'selected' : ''}`}
                  key={track.title}
                  onClick={() => playTrack(track)}
                >
                  <span className="track-index">
                    {String(index + 1).padStart(2, '0')}
                  </span>

                  <Artwork variant={track.color} small />

                  <span className="track-meta">
                    <strong>{track.title}</strong>
                    <small>{track.artist}</small>
                  </span>

                  <span className="track-genre">{track.genre}</span>
                  <span className="track-duration">{track.time}</span>

                  <span className="track-play">
                    <Play size={15} fill="currentColor" />
                  </span>
                </button>
              ))}

              {filteredTracks.length === 0 && (
                <p className="empty-state">
                  No tracks match "{query}". Try another search.
                </p>
              )}
            </div>
          </section>

          {audioError && (
            <p className="empty-state" role="status">{audioError}</p>
          )}

          <footer className="footer-note">
            <span>✳</span>
            Made for the love of finding something new.
            <span className="footer-right">MELORA · DISCOVER DIFFERENT</span>
          </footer>
        </div>
      </main>

      <footer className="player-bar">
        <div className="now-playing">
          <Artwork variant={activeTrack.color} small />

          <div className="now-meta">
            <strong>{activeTrack.title}</strong>
            <span>{activeTrack.artist}</span>
          </div>

          <button className="icon-button like-button" aria-label="Like track">
            <Heart size={17} />
          </button>
        </div>

        <div className="player-center">
          <div className="player-controls">
            <button
              className="player-icon"
              aria-label="Previous track"
              onClick={playPrevious}
            >
              <SkipBack size={17} fill="currentColor" />
            </button>

            <button
              className="play-button"
              onClick={togglePlay}
              aria-label={playing ? 'Pause' : 'Play'}
            >
              {playing
                ? <Pause size={17} fill="currentColor" />
                : <Play size={17} fill="currentColor" />
              }
            </button>

            <button
              className="player-icon"
              aria-label="Next track"
              onClick={playNext}
            >
              <SkipForward size={17} fill="currentColor" />
            </button>
          </div>

          <div className="progress-row">
            <span>{formatTime(currentTime)}</span>

            <input
              className="progress-track"
              type="range"
              min="0"
              max={duration || 100}
              value={Math.min(currentTime, duration || 100)}
              onChange={seekAudio}
              aria-label="Audio progress"
            />

            <span>{duration ? formatTime(duration) : activeTrack.time}</span>
          </div>
        </div>

        <div className="player-extra">
          <AudioLines size={17} />
          <Volume2 size={17} />

          <input
            className="volume-track"
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={volume}
            onChange={event => setVolume(Number(event.target.value))}
            aria-label="Volume"
          />

          <button className="icon-button queue-button" aria-label="Queue">
            <Library size={17} />
          </button>
        </div>
      </footer>
    </div>
  )
}

export default App
