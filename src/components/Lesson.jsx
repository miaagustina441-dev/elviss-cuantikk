import React, { useState } from 'react';
import './Lesson.css'; 
import EndScreen from './EndScreen';

const LESSONS = {
  1: { title: 'Penjumlahan & Pengurangan Desimal', desc: 'Mengenal penjumlahan dan pengurangan bilangan desimal, aturan penjajaran koma, contoh, dan latihan interaktif.' },
  2: { title: 'Perkalian & Pembagian Desimal', desc: 'Cara menghitung perkalian dan pembagian dengan bilangan desimal serta teknik penjajaran dan pembulatan.' },
  3: { title: 'Soal Cerita dengan Desimal', desc: 'Mengaplikasikan operasi desimal ke dalam soal cerita kontekstual.' },
};

function makeSampleProblems(id, level) {
  if (id === 1) {
    const data = [
      [
        { q: '7.25 + 3.6 = ?', a: '10.85' },
        { q: '9.004 - 2.5 = ?', a: '6.504' },
      ],
      [
        { q: '4.2 + 5.8 = ?', a: '10' },
        { q: '12.5 - 7.3 = ?', a: '5.2' },
      ],
    ];
    return data[level - 1] || [];
  }

  if (id === 2) {
    const data = [
      [
        { q: '2.5 × 4 = ?', a: '10' },
        { q: '6.3 ÷ 0.7 = ?', a: '9' },
      ],
      [
        { q: '1.2 × 3.5 = ?', a: '4.2' },
        { q: '8.4 ÷ 1.2 = ?', a: '7' },
      ],
    ];
    return data[level - 1] || [];
  }

  const data = [
    [
      { q: 'Sebuah roket menempuh 12.5 km, lalu 3.75 km lagi — berapa totalnya?', a: '16.25' },
      { q: 'Satu bahan berbobot 2.5 kg dibagi 5 bagian sama rata — berapa tiap bagian?', a: '0.5' },
    ],
    [
      { q: 'Pesawat luar angkasa membawa 15.6 ton bahan bakar, lalu menggunakan 2.8 ton. Berapa sisa bahan bakarnya?', a: '12.8' },
      { q: 'Astronot menempuh 9.6 km dalam 4 jam. Berapa km tiap jam?', a: '2.4' },
    ],
  ];
  return data[level - 1] || [];
}

export default function Lesson({ id, onBack }) {
  const [level, setLevel] = useState(1);
  const [problems, setProblems] = useState(makeSampleProblems(id, level));
  const [answers, setAnswers] = useState({});
  const [feedbacks, setFeedbacks] = useState({}); // ← Feedback per soal
  const [showEnd, setShowEnd] = useState(false);
  const [launching, setLaunching] = useState(false);

  function check(i) {
    return (answers[i] || '').trim() === problems[i].a;
  }

  const allCorrect = problems.length > 0 && problems.every((_, i) => check(i));

  const handleCheck = (i) => {
    setFeedbacks(prev => ({
      ...prev,
      [i]: check(i) ? 'correct' : 'wrong'
    }));
  };

  const handleNextLevel = () => {
    if (level === 2) {
      setShowEnd(true);
    } else {
      setLaunching(true);
      setTimeout(() => {
        setLaunching(false);
        const next = level + 1;
        setLevel(next);
        setProblems(makeSampleProblems(id, next));
        setAnswers({});
        setFeedbacks({});
      }, 2500);
    }
  };

  if (showEnd) return <EndScreen onBack={onBack} />;

  return (
    <div className="lesson">
      {launching ? (
        <div className="launch-screen">
          <div className="rocket">🚀</div>
          <p>Meninggalkan planet Level {level}...</p>
        </div>
      ) : (
        <>
          {/* Tombol Kembali — pojok kiri atas */}
          <button className="btn ghost" onClick={onBack}>← Kembali</button>

          {/* Header: Judul & Deskripsi */}
          <div className="lesson-header">
            <h2>{LESSONS[id].title}</h2>
            <p className="muted">Level {level} — {LESSONS[id].desc}</p>
          </div>

          {/* Daftar Soal */}
          <div className="problem-list">
            {problems.map((p, i) => (
              <div className="problem-card" key={i}>
                <div className="problem-q">{p.q}</div>
                <input
                  className={`answer-input ${feedbacks[i]}`}
                  value={answers[i] || ''}
                  onChange={e => setAnswers({ ...answers, [i]: e.target.value })}
                  placeholder="Jawaban"
                />
                <button
                  className="btn submit"
                  onClick={() => handleCheck(i)}
                >
                  Submit
                </button>
                {feedbacks[i] && (
                  <div className={`feedback ${feedbacks[i]}`}>
                    {feedbacks[i] === 'correct' ? '✅ Benar!' : '❌ Salah!'}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Tombol Lanjut — hanya muncul jika semua benar */}
          {allCorrect && (
            <div className="next-level">
              <button className="btn primary" onClick={handleNextLevel}>
                {level === 2 ? 'Selesai 🚀' : 'Lanjut Level 🚀'}
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}