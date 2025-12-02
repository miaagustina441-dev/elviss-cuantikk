// src/components/SpaceMathTheme.jsx
import React, { useState, useEffect } from 'react';
import './QuestionBox.css';

const SpaceMathTheme = ({ onBack }) => {
    const [currentGroup, setCurrentGroup] = useState(0);
    const [currentProblemIndex, setCurrentProblemIndex] = useState(0);
    const [userAnswer, setUserAnswer] = useState('');
    const [showResult, setShowResult] = useState(false);
    const [isCorrect, setIsCorrect] = useState(null);
    const [score, setScore] = useState(0);

    const problemGroups = [
        {
            title: "🚀 Penjumlahan & Pengurangan",
            subtitle: "Operasi dasar bilangan desimal",
            problems: [
                { id: 1, question: "2.3 + 4.5 = ?", answer: "6.8", explanation: "2.3 + 4.5 = 6.8" },
                { id: 2, question: "9.7 - 3.2 = ?", answer: "6.5", explanation: "9.7 - 3.2 = 6.5" },
                { id: 3, question: "5.6 + 7.4 = ?", answer: "13", explanation: "5.6 + 7.4 = 13.0" },
                { id: 4, question: "12.8 - 5.9 = ?", answer: "6.9", explanation: "12.8 - 5.9 = 6.9" },
                { id: 5, question: "3.25 + 4.75 = ?", answer: "8", explanation: "3.25 + 4.75 = 8.00" },
                { id: 6, question: "15.6 - 7.8 = ?", answer: "7.8", explanation: "15.6 - 7.8 = 7.8" },
                { id: 7, question: "6.12 + 3.88 = ?", answer: "10", explanation: "6.12 + 3.88 = 10.00" },
                { id: 8, question: "20.5 - 9.25 = ?", answer: "11.25", explanation: "20.50 - 9.25 = 11.25" },
                { id: 9, question: "7.9 + 8.1 = ?", answer: "16", explanation: "7.9 + 8.1 = 16.0" },
                { id: 10, question: "18.4 - 6.7 = ?", answer: "11.7", explanation: "18.4 - 6.7 = 11.7" },
                { id: 11, question: "4.55 + 5.45 = ?", answer: "10", explanation: "4.55 + 5.45 = 10.00" },
                { id: 12, question: "25.3 - 12.8 = ?", answer: "12.5", explanation: "25.3 - 12.8 = 12.5" },
                { id: 13, question: "9.99 + 0.01 = ?", answer: "10", explanation: "9.99 + 0.01 = 10.00" },
                { id: 14, question: "30.7 - 15.35 = ?", answer: "15.35", explanation: "30.70 - 15.35 = 15.35" },
                { id: 15, question: "11.2 + 8.9 = ?", answer: "20.1", explanation: "11.2 + 8.9 = 20.1" },
                { id: 16, question: "40.0 - 22.6 = ?", answer: "17.4", explanation: "40.0 - 22.6 = 17.4" },
                { id: 17, question: "12.34 + 7.66 = ?", answer: "20", explanation: "12.34 + 7.66 = 20.00" },
                { id: 18, question: "50.5 - 25.75 = ?", answer: "24.75", explanation: "50.50 - 25.75 = 24.75" },
                { id: 19, question: "14.8 + 6.2 = ?", answer: "21", explanation: "14.8 + 6.2 = 21.0" },
                { id: 20, question: "100.0 - 33.3 = ?", answer: "66.7", explanation: "100.0 - 33.3 = 66.7" }
            ]
        },
        {
            title: "⭐ Perkalian & Pembagian",
            subtitle: "Operasi lanjutan bilangan desimal",
            problems: [
                { id: 21, question: "2.5 × 4 = ?", answer: "10", explanation: "2.5 × 4 = 10.0" },
                { id: 22, question: "12.6 ÷ 3 = ?", answer: "4.2", explanation: "12.6 ÷ 3 = 4.2" },
                { id: 23, question: "3.2 × 2.5 = ?", answer: "8", explanation: "3.2 × 2.5 = 8.0" },
                { id: 24, question: "18.9 ÷ 0.9 = ?", answer: "21", explanation: "18.9 ÷ 0.9 = 21" },
                { id: 25, question: "1.5 × 6 = ?", answer: "9", explanation: "1.5 × 6 = 9.0" },
                { id: 26, question: "24.8 ÷ 4 = ?", answer: "6.2", explanation: "24.8 ÷ 4 = 6.2" },
                { id: 27, question: "0.8 × 0.5 = ?", answer: "0.4", explanation: "0.8 × 0.5 = 0.4" },
                { id: 28, question: "7.2 ÷ 0.6 = ?", answer: "12", explanation: "7.2 ÷ 0.6 = 12" },
                { id: 29, question: "4.75 × 2 = ?", answer: "9.5", explanation: "4.75 × 2 = 9.50" },
                { id: 30, question: "35.1 ÷ 3 = ?", answer: "11.7", explanation: "35.1 ÷ 3 = 11.7" },
                { id: 31, question: "1.25 × 8 = ?", answer: "10", explanation: "1.25 × 8 = 10.00" },
                { id: 32, question: "42.4 ÷ 0.8 = ?", answer: "53", explanation: "42.4 ÷ 0.8 = 53" },
                { id: 33, question: "0.6 × 1.5 = ?", answer: "0.9", explanation: "0.6 × 1.5 = 0.9" },
                { id: 34, question: "56.7 ÷ 0.7 = ?", answer: "81", explanation: "56.7 ÷ 0.7 = 81" },
                { id: 35, question: "2.4 × 3.5 = ?", answer: "8.4", explanation: "2.4 × 3.5 = 8.4" },
                { id: 36, question: "63 ÷ 2.1 = ?", answer: "30", explanation: "63 ÷ 2.1 = 30" },
                { id: 37, question: "0.9 × 0.9 = ?", answer: "0.81", explanation: "0.9 × 0.9 = 0.81" },
                { id: 38, question: "72.6 ÷ 1.1 = ?", answer: "66", explanation: "72.6 ÷ 1.1 = 66" },
                { id: 39, question: "3.3 × 3 = ?", answer: "9.9", explanation: "3.3 × 3 = 9.9" },
                { id: 40, question: "81.9 ÷ 0.9 = ?", answer: "91", explanation: "81.9 ÷ 0.9 = 91" }
            ]
        },
        {
            title: "📚 Soal Cerita Antariksa",
            subtitle: "Aplikasi matematika dalam konteks luar angkasa",
            problems: [
                { id: 41, question: "Roket membawa 15.6 ton bahan bakar. Jika dibagi rata ke 3 misi, berapa ton per misi?", answer: "5.2", explanation: "15.6 ÷ 3 = 5.2 ton per misi" },
                { id: 42, question: "Astronot berjalan 8.4 km dalam 2 jam. Berapa kecepatannya (km/jam)?", answer: "4.2", explanation: "8.4 ÷ 2 = 4.2 km/jam" },
                { id: 43, question: "Satelit mengirim data 6.5 GB per jam. Berapa GB dalam 4 jam?", answer: "26", explanation: "6.5 × 4 = 26 GB" },
                { id: 44, question: "Stasiun luar angkasa memiliki 30.5 kg oksigen. Jika dipakai 2.5 kg/hari, berapa hari bertahan?", answer: "12.2", explanation: "30.5 ÷ 2.5 = 12.2 hari" },
                { id: 45, question: "Roket membutuhkan 3.75 liter air pendingin per jam. Berapa liter untuk 8 jam?", answer: "30", explanation: "3.75 × 8 = 30 liter" },
                { id: 46, question: "Gravitasi Bulan adalah 1/6 dari Bumi. Jika beratmu di Bumi 54 kg, berapa beratmu di Bulan (dalam kg)?", answer: "9", explanation: "54 ÷ 6 = 9 kg" },
                { id: 47, question: "Teleskop Hubble mengamati 12.8 bintang per menit. Berapa dalam 5 menit?", answer: "64", explanation: "12.8 × 5 = 64 bintang" },
                { id: 48, question: "Komet bergerak 24.6 km/detik. Berapa km dalam 1.5 menit?", answer: "2214", explanation: "1.5 menit = 90 detik → 24.6 × 90 = 2214 km" },
                { id: 49, question: "Panel surya menghasilkan 4.8 kWh per hari. Berapa dalam 7 hari?", answer: "33.6", explanation: "4.8 × 7 = 33.6 kWh" },
                { id: 50, question: "Roket SpaceX membutuhkan 111.5 ton bahan bakar. Jika 45.3 ton sudah diisi, berapa ton lagi yang dibutuhkan?", answer: "66.2", explanation: "111.5 - 45.3 = 66.2 ton" },
                { id: 51, question: "Astronot membawa 5.25 kg makanan per hari. Berapa kg untuk 12 hari?", answer: "63", explanation: "5.25 × 12 = 63 kg" },
                { id: 52, question: "Jarak Bumi ke Bulan rata-rata 384.4 ribu km. Jika pesawat menempuh 9.61 ribu km/jam, berapa jam perjalanan?", answer: "40", explanation: "384.4 ÷ 9.61 = 40 jam" },
                { id: 53, question: "Stasiun luar angkasa berputar 16.8 kali per hari. Berapa kali dalam 3 hari?", answer: "50.4", explanation: "16.8 × 3 = 50.4 kali" },
                { id: 54, question: "Sebuah asteroid bergerak 18.2 km/detik. Berapa km dalam 2 menit?", answer: "2184", explanation: "2 menit = 120 detik → 18.2 × 120 = 2184 km" },
                { id: 55, question: "Suhu di Mars siang hari rata-rata -5°C, malam hari -73°C. Berapa selisih suhunya?", answer: "68", explanation: "(-5) - (-73) = 68°C" },
                { id: 56, question: "Roket membawa 8 modul, masing-masing berat 2.75 ton. Berapa total beratnya?", answer: "22", explanation: "8 × 2.75 = 22 ton" },
                { id: 57, question: "Pesawat luar angkasa memiliki 48.6 liter air. Jika dibagi untuk 6 astronot, berapa liter per orang?", answer: "8.1", explanation: "48.6 ÷ 6 = 8.1 liter" },
                { id: 58, question: "Diameter Jupiter adalah 139.82 ribu km. Berapa 0.1 kali diameternya (dalam km)?", answer: "13982", explanation: "139.82 × 0.1 = 13.982 ribu km = 13982 km" },
                { id: 59, question: "Sinyal dari Mars membutuhkan 12.6 menit untuk sampai ke Bumi. Berapa detik?", answer: "756", explanation: "12.6 × 60 = 756 detik" },
                { id: 60, question: "Roket menghabiskan 7.25 ton bahan bakar per jam. Berapa ton dalam 4 jam?", answer: "29", explanation: "7.25 × 4 = 29 ton" }
            ]
        }
    ];

    // --- Guard clause: pastikan data valid ---
    const currentGroupData = problemGroups[currentGroup];
    if (!currentGroupData) {
        return <div className="error">Level tidak ditemukan</div>;
    }

    const problems = currentGroupData.problems;
    if (currentProblemIndex < 0 || currentProblemIndex >= problems.length) {
        return <div className="error">Soal tidak valid</div>;
    }

    const currentProblem = problems[currentProblemIndex];
    const isLastProblemInGroup = currentProblemIndex === problems.length - 1;
    const isLastGroup = currentGroup === problemGroups.length - 1;

    // Reset saat ganti grup
    useEffect(() => {
        setCurrentProblemIndex(0);
        setUserAnswer('');
        setShowResult(false);
        setIsCorrect(null);
        setScore(0);
    }, [currentGroup]);

    // --- Handle jawaban ---
    const handleCheck = () => {
        const ans = userAnswer.trim();
        if (!ans) return;

        const userNum = parseFloat(ans);
        const correctNum = parseFloat(currentProblem.answer);
        const correct = !isNaN(userNum) && Math.abs(userNum - correctNum) < 0.001;

        setIsCorrect(correct);
        setShowResult(true);

        if (correct) {
            setScore(prev => prev + 1);

            setTimeout(() => {
                if (isLastProblemInGroup) {
                    if (isLastGroup) {
                        alert(`🎉 Selamat! Kamu menyelesaikan semua level!\nSkor Akhir: ${score + 1} dari ${problems.length}`);
                        setCurrentGroup(0);
                    } else {
                        setCurrentGroup(prev => prev + 1);
                    }
                } else {
                    setCurrentProblemIndex(prev => prev + 1);
                    setUserAnswer('');
                    setShowResult(false);
                    setIsCorrect(null);
                }
            }, 1000);
        }
    };

    const handleRetry = () => {
        setUserAnswer('');
        setShowResult(false);
        setIsCorrect(null);
    };

    return (
        <div className="space-math-container">
            <div className="space-math-content">
                <header className="space-header">
                    <div className="header-main">
                        <div className="title-section">
                            <button className="back-button" onClick={onBack}>← Kembali</button>
                            <h1 className="main-title">Matematika Antariksa</h1>
                            <p className="subtitle">Petualangan Belajar Bilangan Desimal</p>
                        </div>
                        <div className="progress-section">
                            <div className="progress-bar">
                                <div
                                    className="progress-fill"
                                    style={{ width: `${((currentGroup + 1) / problemGroups.length) * 100}%` }}
                                ></div>
                            </div>
                            <span className="progress-text">
                                Level {currentGroup + 1} dari {problemGroups.length}
                            </span>
                        </div>
                    </div>
                </header>

                <div className="divider"></div>

                <div className="group-info">
                    <h2 className="group-title">{currentGroupData.title}</h2>
                    <p className="group-subtitle">{currentGroupData.subtitle}</p>
                    <p className="problem-count">
                        Soal {currentProblemIndex + 1} dari {problems.length}
                    </p>
                </div>

                <div className="problems-container">
                    <div className="problem-card">
                        <div className="problem-header">
                            <span className="problem-number">Soal #{currentProblem.id}</span>
                            <div className="problem-points">+1</div>
                        </div>
                        <div className="question">{currentProblem.question}</div>
                        <div className="answer-section">
                            <input
                                type="text"
                                className="answer-input"
                                placeholder="Ketik jawabanmu..."
                                value={userAnswer}
                                onChange={(e) => setUserAnswer(e.target.value)}
                                disabled={showResult && isCorrect}
                            />

                            {showResult && (
                                <div className={`result-feedback ${isCorrect ? 'correct' : 'incorrect'}`}>
                                    <div className="feedback-icon">{isCorrect ? '✓' : '✗'}</div>
                                    <div className="feedback-content">
                                        {isCorrect ? (
                                            <span className="correct-text">Benar!</span>
                                        ) : (
                                            <span className="incorrect-text">
                                                Jawaban: <strong>{currentProblem.answer}</strong>
                                            </span>
                                        )}
                                        <div className="explanation">{currentProblem.explanation}</div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                <div className="divider"></div>

                <div className="navigation-section">
                    <div className="nav-buttons">
                        <button
                            className="nav-btn prev-btn"
                            onClick={() => setCurrentProblemIndex(prev => Math.max(0, prev - 1))}
                            disabled={currentProblemIndex === 0}
                        >
                            ← Soal Sebelumnya
                        </button>

                        <div className="action-buttons">
                            {!showResult ? (
                                <button
                                    className="check-btn"
                                    onClick={handleCheck}
                                    disabled={!userAnswer.trim() || isNaN(parseFloat(userAnswer.trim()))}
                                >
                                    🌕 Periksa Jawaban
                                </button>
                            ) : (
                                <div className="results-actions">
                                    <div className="score-display">
                                        Skor: {score}/{problems.length}
                                    </div>
                                    {isCorrect ? (
                                        isLastProblemInGroup ? (
                                            isLastGroup ? (
                                                <span className="auto-continue">🎉 Semua level selesai!</span>
                                            ) : (
                                                <span className="auto-continue">✅ Benar! Lanjut ke level berikutnya...</span>
                                            )
                                        ) : (
                                            <span className="auto-continue">✅ Benar! Soal berikutnya segera muncul...</span>
                                        )
                                    ) : (
                                        <button className="check-btn" onClick={handleRetry}>🔁 Coba Lagi</button>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                <footer className="space-footer">
                    <div className="footer-content">
                        <div className="footer-text">
                            <span className="footer-icon">👨‍🚀</span>
                            Selamat Belajar Matematika!
                        </div>
                    </div>
                </footer>
            </div>
        </div>
    );
};

export default SpaceMathTheme;