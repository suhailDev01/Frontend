import {
  Home,
  Search,
  Library,
  Plus,
  ArrowRight,
  Download,
} from "lucide-react";

const Sidebar = () => {
  return (
    <aside className="sidebar">

      <h2 className="logo">◉ Spotify</h2>

      <nav className="main-nav">

        <a className="nav-item active">
          <Home size={22} />
          <span>Home</span>
        </a>

        <a className="nav-item">
          <Search size={22} />
          <span>Search</span>
        </a>

      </nav>

      <div className="library-header">

        <div className="library-title">
          <Library size={22} />
          <span>Your Library</span>
        </div>

        <div className="library-actions">
          <Plus size={20} />
          <ArrowRight size={20} />
        </div>

      </div>

      <div className="library-filters">
        <button>Playlists</button>
        <button>Artists</button>
        <button>Albums</button>
      </div>

      <div className="playlist-list">

        <div className="playlist-item">
          <div className="playlist-cover liked-cover">♥</div>
          <div>
            <h4>Liked Songs</h4>
            <p>Playlist · 128 songs</p>
          </div>
        </div>

        <div className="playlist-item">
          <div className="playlist-cover">♫</div>
          <div>
            <h4>My Playlist #1</h4>
            <p>Playlist · You</p>
          </div>
        </div>

        <div className="playlist-item">
          <div className="playlist-cover cover-two">♪</div>
          <div>
            <h4>Late Night Drives</h4>
            <p>Playlist · You</p>
          </div>
        </div>

        <div className="playlist-item">
          <div className="playlist-cover cover-three">✦</div>
          <div>
            <h4>Focus Mode</h4>
            <p>Playlist · You</p>
          </div>
        </div>

      </div>

      <div className="install-app">
        <Download size={18} />
        <span>Install App</span>
      </div>

    </aside>
  );
};

export default Sidebar;