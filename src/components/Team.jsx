import React from 'react';
import './Team.css'; // ← pastikan file CSS ini ada

export default function Team({ onBack }) {
  const members = [
    {
      name: 'Mia Agustina Timbadua',
      role: 'Pengembang & Materi',
      bio: 'Hai! Aku Miett, yang membuat semua materi dan interaksi di sini. Semoga kamu senang belajar bersama aku di antariksa! 🚀📚',
      avatar: '/assets/images/imoet.jpeg', // ← Foto Pengembang & Materi
    },
    {
  name: 'Elvis Aprilla',
  role: 'Developer',
  bio: 'Aku Elvis, bertanggung jawab atas tampilan yang cantik dan menyenangkan. Semoga kamu nyaman melihatnya!',
  avatar: '/assets/images/ell catikkk.jpeg', // ← sudah tanpa spasi
    },
       {
  name: 'Selvi Yunita',
  role: 'Desainer UI/UX',
  bio: 'Aku Selvi, Semoga MEYOPBILDES bisa  membuat kamu nyaman dan membantu kamu untuk belajar dengan Semagat!',
  avatar: '/assets/images/yuni.jpeg', // ← sudah tanpa spasi
    },
  ];

  return (
    <div className="team">
      {/* Tombol Kembali */}
      <button className="btn ghost" onClick={onBack}>← Kembali</button>

      {/* Judul */}
      <h2 className="title">Anggota Tim</h2>

      {/* Daftar Anggota */}
      <div className="members-list">
        {members.map((m, i) => (
          <div key={i} className="member-item">
            <img src={m.avatar} alt={m.name} className="avatar" />
            <div className="member-info">
              <span className="member-name">{m.name}</span>
              <span className="member-role">— {m.role}</span>
              <p className="member-bio">{m.bio}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}