import React from 'react';
import './LearningGoals.css'; // ← pastikan file CSS ini ada

export default function LearningGoals({ onBack }) {
  return (
    <div className="learning-goals">
      {/* Judul */}
      <h2 className="title">Capaian & Tujuan Pembelajaran</h2>

      {/* Kartu CP */}
      <div className="goal-card">
        <h3 className="card-title">Capaian Pembelajaran (CP)</h3>
        <p className="card-text">
          Peserta didik mampu memahami konsep operasi bilangan desimal dan menerapkannya
          dalam berbagai konteks kehidupan sehari-hari.
        </p>
      </div>

      {/* Kartu TP */}
      <div className="goal-card">
        <h3 className="card-title">Tujuan Pembelajaran (TP)</h3>
        <ul className="card-list">
          <li>Mengenal konsep penjumlahan dan pengurangan bilangan desimal.</li>
          <li>Melakukan operasi perkalian dan pembagian bilangan desimal.</li>
          <li>Menyelesaikan soal cerita yang berkaitan dengan operasi bilangan desimal.</li>
        </ul>
      </div>

      {/* Tombol Kembali */}
      <button className="btn primary" onClick={onBack}>
        ← Kembali ke Menu
      </button>
    </div>
  );
}