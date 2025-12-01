import React, { useState } from "react";
import Lesson from "./Lesson";
import EndScreen from "./EndScreen";

export default function LessonPage({ lessonNumber, onBackToMenu }) {
  const [level, setLevel] = useState(1);
  const [isComplete, setIsComplete] = useState(false);

  const handleLevelComplete = () => {
    if (level < 3) {
      setLevel(level + 1);
    } else {
      setIsComplete(true);
    }
  };

  if (isComplete) {
    return <EndScreen onBackToMenu={onBackToMenu} lessonNumber={lessonNumber} />;
  }

  return (
    <div className="lesson-page">
      <button className="btn ghost" onClick={onBackToMenu}>← Kembali</button>
      <h2>Materi {lessonNumber} — Level {level}</h2>
      <Lesson
        lessonNumber={lessonNumber}
        level={level}
        onLevelComplete={handleLevelComplete}
      />
    </div>
  );
}
