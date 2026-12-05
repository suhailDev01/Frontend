import { Play } from "lucide-react";

const MusicCard = ({ music, onPlay }) => {
  return (
    <div
      className="music-card"
      onClick={() => onPlay(music)}
    >

      <div className="music-image">

        <img src={music.image} alt={music.title} />

        <button className="play-button">
          <Play size={21} fill="black" />
        </button>

      </div>

      <h3>{music.title}</h3>

      <p>{music.artist}</p>

    </div>
  );
};

export default MusicCard;