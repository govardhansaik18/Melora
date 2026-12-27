
import { useState, useRef } from 'react'
import {
  AudioLines, Bell, Compass, Disc3, Headphones, Heart, Home,
  Library, ListMusic, MoreHorizontal, Pause, Play, Plus, Radio,
  Search, SkipBack, SkipForward, SlidersHorizontal, Sparkles,
  Volume2, Waves
} from 'lucide-react'

const tracks = [
  {
    title: 'Veera Veera',
    artist: 'Original Recording',
    genre: 'Original',
    time: '0:00',
    color: 'cover-one',
    audioSrc: '/music/Veera%20Veera.mp3'
  },
  { title: 'Slow Motion', artist: 'juniper skies', genre: 'Lo-fi', time: '2:58', color: 'cover-two' },
  { title: 'Blue Hour', artist: 'NOVA LANE', genre: 'Indie electronic', time: '4:16', color: 'cover-three' },
  { title: 'Somewhere, Softly', artist: 'Mira Sol', genre: 'Bedroom pop', time: '3:31', color: 'cover-four' },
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
  },
]

function Artwork({ variant = 'cover-one', small = false }) {
  return (
    <div className={`artwork ${variant} ${small ? 'artwork-small' : ''}`}>
      <span className="artwork-orb" />
      <span className="artwork-lines" />
    </div>
  )
}

function App() {
  const audioRef = useRef(null)

  const [activeNav, setActiveNav] = useState('Home')
  const [playing, setPlaying] = useState(false)
  const [activeTrack, setActiveTrack] = useState(tracks[0])
  const [query, setQuery] = useState('')
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(0.8)
  const [audioError, setAudioError] = useState('')

  const formatTime = (seconds) => {
    if (!Number.isFinite(seconds)) return '0:00'

    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)

    return `${mins}:${String(secs).padStart(2, '0')}`
  }

  const playTrack = async (track) => {
    setActiveTrack(track)
    setCurrentTime(0)
    setDuration(0)
    setAudioError('')

    const audio = audioRef.current

    if (!audio || !track.audioSrc) {
      setPlaying(false)
      setAudioError('Audio is not available for this demo track.')
      return
    }

    audio.pause()
    audio.src = track.audioSrc
    audio.volume = volume
    audio.load()

    try {
      await audio.play()
      setPlaying(true)
    } catch (error) {
      console.error('Playback error:', error)
      setPlaying(false)
      setAudioError('Unable to play this audio. Please check the file.')
    }
  }

  const togglePlayback = async () => {
    const audio = audioRef.current

    if (!audio) return

    if (audio.paused) {
      if (!audio.src) {
        await playTrack(activeTrack)
        return
      }

      try {
        await audio.play()
        setPlaying(true)
        setAudioError('')
      } catch (error) {
        console.error('Playback error:', error)
        setPlaying(false)
        setAudioError('Unable to play this audio.')
      }
    } else {
      audio.pause()
      setPlaying(false)
    }
  }

  const changeTrack = (direction) => {
    const currentIndex = tracks.findIndex(
      track => track.title === activeTrack.title
    )

    const nextIndex =
      (currentIndex + direction + tracks.length) % tracks.length

    playTrack(tracks[nextIndex])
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
        onTimeUpdate={e => setCurrentTime(e.target.currentTime)}
        onLoadedMetadata={e => setDuration(e.target.duration)}
        onEnded={() => {
          setPlaying(false)
          changeTrack(1)
        }}
        onPause={() => setPlaying(false)}
        onPlay={() => setPlaying(true)}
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
              onChange={e => setQuery(e.target.value)}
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

              <h1>Sound finds<br />its way <em>to you.</em></h1>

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

              <button className="text-button" onClick={() => setActiveNav('Explore')}>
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

              <button className="text-button" onClick={() => setActiveNav('Explore')}>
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
                  <span className="track-duration">
                    {track.audioSrc && duration && activeTrack.title === track.title
                      ? formatTime(duration)
                      : track.time}
                  </span>

                  <span className="track-play">
                    {playing && activeTrack.title === track.title
                      ? <Pause size={15} fill="currentColor" />
                      : <Play size={15} fill="currentColor" />}
                  </span>
                </button>
              ))}

              {filteredTracks.length === 0 && (
                <p className="empty-state">
                  No tracks match “{query}”. Try another search.
                </p>
              )}
            </div>
          </section>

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
              onClick={() => changeTrack(-1)}
            >
              <SkipBack size={17} fill="currentColor" />
            </button>

            <button
              className="play-button"
              onClick={togglePlayback}
              aria-label={playing ? 'Pause' : 'Play'}
            >
              {playing
                ? <Pause size={17} fill="currentColor" />
                : <Play size={17} fill="currentColor" />}
            </button>

            <button
              className="player-icon"
              aria-label="Next track"
              onClick={() => changeTrack(1)}
            >
              <SkipForward size={17} fill="currentColor" />
            </button>
          </div>

          <div className="progress-row">
            <span>{formatTime(currentTime)}</span>

            <input
              type="range"
              min="0"
              max={duration || 0}
              value={Math.min(currentTime, duration || 0)}
              onChange={e => {
                const time = Number(e.target.value)
                if (audioRef.current) {
                  audioRef.current.currentTime = time
                  setCurrentTime(time)
                }
              }}
              disabled={!duration}
              aria-label="Song progress"
            />

            <span>{formatTime(duration)}</span>
          </div>
        </div>

        <div className="player-extra">
          <AudioLines size={17} />
          <Volume2 size={17} />

          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={volume}
            onChange={e => {
              const value = Number(e.target.value)
              setVolume(value)

              if (audioRef.current) {
                audioRef.current.volume = value
              }
            }}
            aria-label="Volume"
          />

          <button className="icon-button queue-button" aria-label="Queue">
            <Library size={17} />
          </button>
        </div>
      </footer>

      {audioError && (
        <div
          role="status"
          style={{
            position: 'fixed',
            bottom: '100px',
            left: '50%',
            transform: 'translateX(-50%)',
            background: '#292334',
            color: 'white',
            padding: '12px 20px',
            borderRadius: '10px',
            zIndex: 1000
          }}
        >
          {audioError}
        </div>
      )}
    </div>
  )
}

export default App
