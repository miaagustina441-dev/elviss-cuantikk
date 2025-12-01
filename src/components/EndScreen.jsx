import React from 'react';
import './EndScreen.css';

export default function EndScreen({ onBack }) {
  return (
    <div className="end-screen">
      {/* Efek Bintang Animasi */}
      <div className="stars" aria-hidden />

      {/* Judul */}
      <h2 className="title">🎉 Selamat! Kamu Telah Menyelesaikan Semua Level!</h2>

      {/* Subjudul */}
      <p className="subtitle">Kamu hebat! Teruslah belajar dan jelajahi angkasa bersama kami! 🚀</p>

      {/* Tombol Kembali */}
      <button className="btn primary" onClick={onBack}>
        Kembali ke Menu Utama
      </button>

      {/* Elemen Ruang Angkasa Animasi */}
      <div className="space-element rocket" aria-hidden />
      <div className="space-element star-glow" aria-hidden />
      <div className="space-element orbit" aria-hidden />
    </div>
  );
}