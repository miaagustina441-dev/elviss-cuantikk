import React from 'react';
import './SplashScreen.css';

export default function SplashScreen({ onStart }) {
  return (
    <div className="splash">
      <div className="splash-bg" aria-hidden="true"></div>

      {/* Konten utama — termasuk tombol di tengah */}
      <div className="splash-card">
        <h1 className="brand">Meyopbildes</h1>
        <p className="tag">Operasi Bilangan Desimal — Jelajah Angkasa</p>
        <button className="start" onClick={onStart}>
          Mulai Petualangan
        </button>
      </div>

      <div className="stars" aria-hidden />
    </div>
  );
}