import { useState } from "react";

const ServiceCard = ({ service }) => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setPosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative overflow-hidden max-w-lg m-2 sm:m-4 rounded-xl p-[1.5px] bg-gray-200 dark:bg-gray-800 transition-all duration-300 hover:shadow-xl hover:shadow-indigo-500/15 dark:hover:shadow-indigo-400/20"
    >
      {/* Cursor-following border spotlight */}
      <div
        className="pointer-events-none absolute -inset-px rounded-xl transition-opacity duration-300"
        style={{
          opacity: isHovered ? 1 : 0,
          background: `radial-gradient(260px circle at ${position.x}px ${position.y}px, rgba(59, 130, 246, 0.9), rgba(99, 102, 241, 0.75) 40%, rgba(168, 85, 247, 0.45) 70%, transparent 100%)`,
        }}
      />

      {/* Inner card surface */}
      <div className="relative z-10 flex items-center gap-10 p-8 rounded-[10.5px] bg-white dark:bg-gray-900 border border-transparent group-hover:border-indigo-400/30 transition-colors duration-300">
        <div className="bg-gray-100 dark:bg-gray-700 rounded-full shrink-0">
          <img
            src={service.icon}
            alt={service.title}
            className="max-w-24 bg-white dark:bg-gray-900 rounded-full m-2"
          />
        </div>

        <div className="flex-1">
          <h3 className="font-bold">{service.title}</h3>
          <p className="text-sm mt-2">{service.description}</p>
        </div>
      </div>
    </div>
  );
};

export default ServiceCard;
