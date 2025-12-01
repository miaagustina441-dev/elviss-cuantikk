import React from 'react';
import './ActivitySelection.css';

export default function ActivitySelection({ onBack }) {
  const activities = [
    {
      id: 1,
      title: 'Kegiatan Belajar 1',
      subtitle: 'Materi +, -',
      icon: '/assets/images/kelinci.png', // Gambar kelinci
    },
    {
      id: 2,
      title: 'Kegiatan Belajar 2',
      subtitle: 'Materi x, :',
      icon: '/assets/images/anjing.png', // Gambar anjing
    },
    {
      id: 3,
      title: 'Kegiatan Belajar 3',
      subtitle: 'Materi Soal Cerita',
      icon: '/assets/images/katak.png', // Gambar katak
    },
  ];

  return (
    <div className="activity-selection">
      {/* Tombol Kembali — pojok kiri atas */}
      <button className="btn ghost" onClick={onBack}>← Kembali</button>

      {/* Judul */}
      <h2 className="title">Pilih Kegiatan Belajar</h2>

      {/* Daftar Aktivitas */}
      <div className="activities-list">
        {activities.map((act, i) => (
          <button
            key={i}
            className="activity-card"
            onClick={() => alert(`Masuk ke Kegiatan ${act.id}`)} // Ganti dengan fungsi navigasi
          >
            <div className="activity-text">
              <span className="activity-title">{act.title}</span>
              <span className="activity-subtitle">{act.subtitle}</span>
            </div>
            <img src={act.icon} alt={act.title} className="activity-icon" />
          </button>
        ))}
      </div>

      {/* Tombol Kembali ke Menu */}
      <button className="btn primary" onClick={onBack}>
        Kembali ke Menu
      </button>

      {/* Elemen Ruang Angkasa Animasi */}
      <div className="space-element rocket" aria-hidden />
      <div className="space-element planet-small" aria-hidden />
      <div className="space-element star-glow" aria-hidden />

      {/* Efek Bintang Animasi */}
      <div className="stars" aria-hidden />
    </div>
  );
}