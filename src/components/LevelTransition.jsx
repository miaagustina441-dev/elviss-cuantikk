import React, { useEffect } from "react";
import "./LevelTransition.css";

export default function LevelTransition({ nextLevel, onFinish }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onFinish();
    }, 3000); // durasi animasi 3 detik
    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <div className="transition-screen">
      <div className="rocket">
        <img src="/images/ply.png" alt="rocket" />
      </div>
      <h2 className="transition-text">Menuju Level {nextLevel}...</h2>
    </div>
  );
}
