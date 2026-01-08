import { useRef } from "react";

const GlowCard = ({ card, index, children }) => {
  const cardRefs = useRef([]);

  const handleMouseMove = (index) => (e) => {
    const cardEl = cardRefs.current[index];
    if (!cardEl) return;

    const rect = cardEl.getBoundingClientRect();
    const mouseX = e.clientX - rect.left - rect.width / 2;
    const mouseY = e.clientY - rect.top - rect.height / 2;

    let angle = Math.atan2(mouseY, mouseX) * (180 / Math.PI);
    angle = (angle + 360) % 360;

    cardEl.style.setProperty("--start", angle + 60);
  };

  return (
    <div
      ref={(el) => (cardRefs.current[index] = el)}
      onMouseMove={handleMouseMove(index)}
      className="
        card card-border timeline-card
        rounded-xl p-8 mb-4
        break-inside-avoid-column
        h-100 flex flex-col
      "
    >
      <div className="glow"></div>

      {/* 🖼️ IMAGE — SAME LOGIC */}
      <div className="flex-9 overflow-hidden rounded-xl">
        <img
          src={card.imgPath}
          alt={card.name}
          className="w-full h-full object-cover"
        />
      </div>

      {/* 📄 CONTENT */}
      <div className="flex-1 mt-4">
        {children}

        {/* Optional description (review) */}
        {card.review && (
          <p className="mt-3 text-sm text-white-60 leading-relaxed">
            {card.review}
          </p>
        )}
      </div>
    </div>
  );
};

export default GlowCard;
