import React, { useState } from 'react';
import './styles.css';

import SplashScreen from './components/SplashScreen';
import Menu from './components/Menu';
import Lesson from './components/Lesson';
import QuestionBank from './components/QuestionBank';
import Instructions from './components/Instructions';
import Team from './components/Team';
import LearningGoals from './components/LearningGoals';
import ActivitySelection from './components/ActivitySelection';
import LearningActivities from './components/LearningActivities';
import LessonContent from './components/LessonContent';

// ❗ Tambahan import yang hilang (ini pemicu error)
import SoalBilanganDesimal from './components/SoalBilanganDesimal';

export default function App() {
  const [route, setRoute] = useState('splash');
  const [lessonId, setLessonId] = useState(null);
  const [selectedActivity, setSelectedActivity] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState(null);

  const goToLesson = (id) => {
    setLessonId(id);
    setRoute('lesson');
  };

  const goToActivity = () => {
    setRoute('activity');
  };

  const goToLearningActivities = () => {
    setRoute('learning-activities');
  };

  const handleSelectActivity = (activityId, category) => {
    setSelectedActivity(activityId);
    setSelectedCategory(category);
    setRoute('lesson-content');
  };

  const openNewQuestionBank = () => {
    setRoute('soal-bilangan-desimal');
  };

  return (
    <div>
      {/* 🌌 Background global */}
      <div className="space-bg" />
      <div className="stars" />

      <div className="app-root">
        {route === 'splash' && <SplashScreen onStart={() => setRoute('menu')} />}

        {route === 'menu' && (
          <Menu
            onStartLesson={goToLearningActivities}
            onOpenBank={openNewQuestionBank}
            onOpenInstructions={() => setRoute('instructions')}
            onOpenTeam={() => setRoute('team')}
            onOpenLearningGoals={() => setRoute('learninggoals')}
          />
        )}

        {route === 'activity' && (
          <ActivitySelection
            onBack={() => setRoute('menu')}
            onGoToLesson={goToLesson}
          />
        )}

        {route === 'learning-activities' && (
          <LearningActivities
            onBackToMenu={() => setRoute('menu')}
            onSelectActivity={handleSelectActivity}
          />
        )}

        {route === 'lesson-content' && (
          <LessonContent
            activityId={selectedActivity}
            category={selectedCategory}
            onBackToActivities={() => setRoute('learning-activities')}
            onBackToMenu={() => setRoute('menu')}
          />
        )}

        {/* ✔ Bank Soal Baru — sudah diperbaiki */}
        {route === 'soal-bilangan-desimal' && (
          <SoalBilanganDesimal onBack={() => setRoute('menu')} />
        )}

        {/* Komponen lama */}
        {route === 'lesson' && (
          <Lesson 
            id={lessonId} 
            onBack={() => setRoute('activity')} 
          />
        )}

        {route === 'bank' && <QuestionBank onBack={() => setRoute('menu')} />}
        {route === 'instructions' && <Instructions onBack={() => setRoute('menu')} />}
        {route === 'team' && <Team onBack={() => setRoute('menu')} />}
        {route === 'learninggoals' && <LearningGoals onBack={() => setRoute('menu')} />}
      </div>
    </div>
  );
}

// test push