import { Play } from "lucide-react";

const QuickAccess = ({ items, onPlay }) => {
  return (
    <div className="quick-grid">

      {items.map((item) => (

        <div
          className="quick-card"
          key={item.id}
          onClick={() => onPlay(item)}
        >

          <img src={item.image} alt={item.title} />

          <h4>{item.title}</h4>

          <button className="quick-play">
            <Play size={18} fill="black" />
          </button>

        </div>

      ))}

    </div>
  );
};

export default QuickAccess;