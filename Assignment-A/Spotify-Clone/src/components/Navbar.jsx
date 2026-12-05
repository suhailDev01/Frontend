import {
  ChevronLeft,
  ChevronRight,
  Search,
} from "lucide-react";

const Navbar = ({ search, setSearch }) => {
  return (
    <header className="navbar">

      <div className="history-buttons">
        <button><ChevronLeft /></button>
        <button><ChevronRight /></button>
      </div>

      <div className="search-box">
        <Search size={20} />

        <input
          type="text"
          placeholder="What do you want to play?"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="navbar-actions">

        <button className="premium-btn">
          Explore Premium
        </button>

        <button className="install-btn">
          Install App
        </button>

        <button className="profile-btn">
          S
        </button>

      </div>

    </header>
  );
};

export default Navbar;