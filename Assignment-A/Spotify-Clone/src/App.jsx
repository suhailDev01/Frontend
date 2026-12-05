import { useState } from "react";

import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import QuickAccess from "./components/QuickAccess";
import MusicSection from "./components/MusicSection";
import Player from "./components/Player";

import {
  quickAccess,
  madeForYou,
  recentlyPlayed,
} from "./data/MusicData";

const App = () => {

  const [currentMusic, setCurrentMusic] = useState(
    madeForYou[0]
  );

  const [playing, setPlaying] = useState(false);

  const [search, setSearch] = useState("");

  const handlePlay = (music) => {
    setCurrentMusic(music);
    setPlaying(true);
  };

  const filteredQuickAccess = quickAccess.filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase())
  );

  const filteredMadeForYou = madeForYou.filter((item) =>
    `${item.title} ${item.artist}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const filteredRecentlyPlayed = recentlyPlayed.filter((item) =>
    `${item.title} ${item.artist}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="app-container">

      <Sidebar />

      <main className="main-content">

        <Navbar search={search} setSearch={setSearch} />

        <div className="home-content">

          <h1>Good afternoon</h1>

          <QuickAccess
            items={filteredQuickAccess}
            onPlay={handlePlay}
          />

          <MusicSection
            title="Made For You"
            music={filteredMadeForYou}
            onPlay={handlePlay}
          />

          <MusicSection
            title="Recently Played"
            music={filteredRecentlyPlayed}
            onPlay={handlePlay}
          />

        </div>

      </main>

      <Player
        currentMusic={currentMusic}
        playing={playing}
        setPlaying={setPlaying}
      />

    </div>
  );
};

export default App;