import {
  Shuffle,
  SkipBack,
  Play,
  Pause,
  SkipForward,
  Repeat,
  Heart,
  Volume2,
  ListMusic,
} from "lucide-react";

const Player = ({ currentMusic, playing, setPlaying }) => {

  return (
    <footer className="player">

      <div className="current-track">

        <img src={currentMusic.image} alt="" />

        <div className="track-info">
          <h4>{currentMusic.title}</h4>
          <p>{currentMusic.artist}</p>
        </div>

        <Heart size={19} />

      </div>

      <div className="player-center">

        <div className="player-controls">

          <button><Shuffle /></button>
          <button><SkipBack /></button>

          <button
            className="play-pause"
            onClick={() => setPlaying(!playing)}
          >
            {playing
              ? <Pause fill="black" />
              : <Play fill="black" />
            }
          </button>

          <button><SkipForward /></button>
          <button><Repeat /></button>

        </div>

        <div className="progress-container">

          <span>1:24</span>

          <div className="progress-bar">
            <div className="progress-fill"></div>
          </div>

          <span>3:20</span>

        </div>

      </div>

      <div className="player-right">
        <ListMusic />
        <Volume2 />

        <div className="volume-bar">
          <div></div>
        </div>
      </div>

    </footer>
  );
};

export default Player;