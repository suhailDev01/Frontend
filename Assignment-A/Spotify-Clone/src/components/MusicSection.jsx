import MusicCard from "./MusicCard";

const MusicSection = ({ title, music, onPlay }) => {
  return (
    <section className="music-section">

      <div className="section-header">

        <h2>{title}</h2>

        <button>Show all</button>

      </div>

      <div className="music-grid">

        {music.map((item) => (

          <MusicCard
            key={item.id}
            music={item}
            onPlay={onPlay}
          />

        ))}

      </div>

    </section>
  );
};

export default MusicSection;