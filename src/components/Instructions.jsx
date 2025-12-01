import React from 'react';
import './Instructions.css'; // ← pastikan file CSS ini ada

export default function Instructions({ onBack }) {
  return (
    <div className="instructions">
      {/* Tombol Kembali */}
      <button className="btn ghost" onClick={onBack}>← Kembali</button>

      {/* Judul */}
      <h2 className="title">Petunjuk Penggunaan</h2>

      {/* Daftar Petunjuk */}
      <div className="guide-list">
        <div className="guide-item">
          <span className="step">1</span>
          <p>Pilih materi yang ingin dipelajari dari menu <strong>“Mulai Belajar”</strong>.</p>
        </div>
        <div className="guide-item">
          <span className="step">2</span>
          <p>Kerjakan latihan pada halaman materi. Masukkan jawaban lalu periksa.</p>
        </div>
        <div className="guide-item">
          <span className="step">3</span>
          <p>Gunakan <strong>Kumpulan Soal</strong> untuk latihan tambahan.</p>
        </div>
        <div className="guide-item">
          <span className="step">4</span>
          <p>Untuk bantuan dan informasi tim, buka bagian <strong>Anggota</strong> dan <strong>CP & TP</strong>.</p>
        </div>
      </div>
    </div>
  );
}