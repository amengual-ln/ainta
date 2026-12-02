"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { todayInBuenosAires } from "@/lib/events";

const flakes = Array.from({ length: 42 }, (_, index) => {
  const duration = 22 + (index * 7) % 19;

  return {
    "--snow-left": `${(index * 47.3) % 100}%`,
    "--snow-size": `${1.5 + (index % 5) * 0.55}px`,
    "--snow-duration": `${duration}s`,
    "--snow-delay": `${-((index * 13) % duration)}s`,
    "--snow-drift": `${12 + (index * 11) % 30}px`,
    "--snow-opacity": 0.2 + (index % 4) * 0.08,
  } as CSSProperties;
});

export default function Snow() {
  const [isDecember, setIsDecember] = useState(false);

  useEffect(() => {
    setIsDecember(todayInBuenosAires().slice(5, 7) === "12");
  }, []);

  if (!isDecember) return null;

  return (
    <div className="seasonal-snow" aria-hidden="true">
      {flakes.map((style, index) => (
        <span className="seasonal-snow-fall" key={index} style={style} />
      ))}
    </div>
  );
}
