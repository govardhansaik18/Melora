import {
  Home, Compass, Radio, Library, Heart, Clock3, Plus, Search,
  Bell, ChevronDown, Play, SkipBack, SkipForward, Shuffle, Repeat,
  Volume2, MoreHorizontal, AudioLines,
} from "lucide-react";

const navigation = [
  { name: "Home", icon: Home },
  { name: "Explore", icon: Compass },
  { name: "Radio", icon: Radio },
];

const library = [
  { name: "Your Playlists", icon: Library },
  { name: "Liked Songs", icon: Heart },
  { name: "Recently Played", icon: Clock3 },
];

function Sidebar() {
  return (
    <aside className="flex w-64 shrink-0 flex-col border-r border-white/[0.07] bg-[#101014] p-6">
      <div className="mb-12 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-600/20 text-violet-400">
          <AudioLines size={23} />
        </div>
        <span className="text-2xl font-bold tracking-tight">
          melora<span className="text-violet-500">.</span>
        </span>
      </div>

      <div className="mb-9">
        <p className="mb-4 text-[10px] font-semibold tracking-[0.2em] text-zinc-500">
          DISCOVER
        </p>
        <nav className="space-y-2">
          {navigation.map(({ name, icon: Icon }) => (
            <button
              key={name}
              type="button"
              className={`flex w-full items-center gap-4 rounded-xl px-4 py-3 text-left text-sm transition-all ${
                name === "Home"
                  ? "bg-violet-500/15 text-violet-300"
                  : "text-zinc-400 hover:bg-white/[0.05] hover:text-white"
              }`}
            >
              <Icon size={19} />
              {name}
            </button>
          ))}
        </nav>
      </div>

      <div>
        <div className="mb-4 flex items-center justify-between">
          <p className="text-[10px] font-semibold tracking-[0.2em] text-zinc-500">
            YOUR LIBRARY
          </p>
          <button type="button" aria-label="Add to library" className="text-zinc-500 hover:text-white">
            <Plus size={17} />
          </button>
        </div>
        <nav className="space-y-2">
          {library.map(({ name, icon: Icon }) => (
            <button
              key={name}
              type="button"
              className="flex w-full items-center gap-4 rounded-xl px-4 py-3 text-left text-sm text-zinc-400 transition-all hover:bg-white/[0.05] hover:text-white"
            >
              <Icon size={19} />
              {name}
            </button>
          ))}
        </nav>
      </div>

      <div className="mt-auto border-t border-white/[0.07] pt-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-700 font-bold">
            M
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-medium">Your Profile</p>
            <p className="text-xs text-zinc-500">Music listener</p>
          </div>
          <MoreHorizontal size={19} className="text-zinc-500" />
        </div>
      </div>
    </aside>
  );
}

function Topbar() {
  return (
    <header className="flex h-[76px] shrink-0 items-center justify-between border-b border-white/[0.07] px-8">
      <div className="relative w-full max-w-md">
        <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" />
        <input
          aria-label="Search music"
          placeholder="Search songs, artists, moods..."
          className="w-full rounded-xl border border-white/[0.06] bg-[#19191f] py-3 pl-12 pr-4 text-sm outline-none placeholder:text-zinc-600 focus:border-violet-500/50"
        />
      </div>
      <div className="ml-6 flex items-center gap-5">
        <button type="button" aria-label="Notifications" className="text-zinc-400 hover:text-white">
          <Bell size={19} />
        </button>
        <button type="button" className="flex items-center gap-2 text-sm text-zinc-300">
          <div className="h-8 w-8 rounded-full bg-gradient-to-br from-violet-400 to-purple-700" />
          <span className="hidden sm:block">Listener</span>
          <ChevronDown size={15} />
        </button>
      </div>
    </header>
  );
}

function MainContent() {
  return (
    <main className="min-h-0 flex-1 overflow-y-auto p-8">
      <section className="relative flex min-h-[260px] flex-col justify-center overflow-hidden rounded-3xl border border-violet-400/10 bg-[#191521] p-10">
        <div className="pointer-events-none absolute -right-20 -top-32 h-96 w-96 rounded-full bg-violet-600/20 blur-[100px]" />
        <div className="pointer-events-none absolute bottom-[-150px] right-20 h-72 w-72 rounded-full bg-fuchsia-500/10 blur-[90px]" />
        <div className="relative z-10">
          <p className="mb-5 text-xs font-semibold tracking-[0.25em] text-violet-300">
            YOUR MUSIC UNIVERSE
          </p>
          <h1 className="max-w-lg text-4xl font-bold leading-tight tracking-tight md:text-5xl">
            Sound finds<br />its way to <span className="text-violet-400">you.</span>
          </h1>
          <p className="mt-4 max-w-md text-sm leading-6 text-zinc-400">
            Discover independent sounds, hidden artists and music that feels like yours.
          </p>
        </div>
      </section>

      <section className="mt-12">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold">Your listening space</h2>
            <p className="mt-1 text-sm text-zinc-500">A little corner for your next discovery.</p>
          </div>
          <span className="text-xs text-violet-400">Coming together</span>
        </div>
        <div className="flex min-h-48 flex-col items-center justify-center rounded-2xl border border-dashed border-white/10 p-6 text-center">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-500/10">
            <AudioLines size={23} className="text-violet-400" />
          </div>
          <p className="font-medium text-zinc-300">Your music journey starts here.</p>
          <p className="mt-2 text-sm text-zinc-500">This space is ready for our next component.</p>
        </div>
      </section>
    </main>
  );
}

function MusicPlayer() {
  return (
    <footer className="flex h-[88px] shrink-0 items-center justify-between gap-6 border-t border-white/[0.08] bg-[#111115] px-6">
      <div className="flex w-1/4 min-w-0 items-center gap-3">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-violet-600 to-fuchsia-900">
          <AudioLines size={22} />
        </div>
        <div className="min-w-0">
          <p className="truncate text-sm font-medium">No track playing</p>
          <p className="text-xs text-zinc-500">Choose your first song</p>
        </div>
        <Heart size={17} className="shrink-0 text-zinc-500" />
      </div>

      <div className="flex w-full max-w-md flex-1 flex-col items-center gap-2">
        <div className="flex items-center gap-6">
          <Shuffle size={16} className="text-zinc-500" />
          <SkipBack size={19} className="text-zinc-400" />
          <button type="button" aria-label="Play" className="flex h-9 w-9 items-center justify-center rounded-full bg-violet-500 text-white transition hover:bg-violet-400">
            <Play size={17} fill="currentColor" />
          </button>
          <SkipForward size={19} className="text-zinc-400" />
          <Repeat size={16} className="text-zinc-500" />
        </div>
        <div className="flex w-full items-center gap-3">
          <span className="text-[10px] text-zinc-500">0:00</span>
          <div className="h-1 flex-1 overflow-hidden rounded-full bg-white/10">
            <div className="h-full w-0 bg-violet-500" />
          </div>
          <span className="text-[10px] text-zinc-500">0:00</span>
        </div>
      </div>

      <div className="flex w-1/4 items-center justify-end gap-3">
        <Volume2 size={18} className="text-zinc-400" />
        <div className="h-1 w-24 rounded-full bg-white/10">
          <div className="h-full w-2/3 rounded-full bg-violet-400" />
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div className="flex h-screen min-h-[600px] overflow-hidden bg-[#0b0b0f] text-white">
      <Sidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar />
        <MainContent />
        <MusicPlayer />
      </div>
    </div>
  );
}
