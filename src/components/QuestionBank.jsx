import React, { useState, useEffect } from 'react';
import './QuestionBox.css';

const SpaceMathTheme = ({ onBack }) => {
    const [answers, setAnswers] = useState({});
    const [showResults, setShowResults] = useState(false);
    const [currentGroup, setCurrentGroup] = useState(0);

    const problemGroups = [
        {
            title: "🚀 Penjumlahan & Pengurangan",
            subtitle: "Operasi dasar bilangan desimal",
            problems: [
                { id: 1, question: "3.2 + 4.8 = ?", answer: "8", explanation: "3.2 + 4.8 = 8.0" },
                { id: 2, question: "7.5 - 2.25 = ?", answer: "5.25", explanation: "7.50 - 2.25 = 5.25" },
                { id: 3, question: "12.4 + 5.75 = ?", answer: "18.15", explanation: "12.40 + 5.75 = 18.15" },
                { id: 4, question: "9.1 - 3.45 = ?", answer: "5.65", explanation: "9.10 - 3.45 = 5.65" },
                { id: 5, question: "6.25 + 8.9 = ?", answer: "15.15", explanation: "6.25 + 8.90 = 15.15" },
                { id: 6, question: "15.8 - 7.35 = ?", answer: "8.45", explanation: "15.80 - 7.35 = 8.45" },
                { id: 7, question: "4.7 + 3.9 = ?", answer: "8.6", explanation: "4.7 + 3.9 = 8.6" },
                { id: 8, question: "10.5 - 4.75 = ?", answer: "5.75", explanation: "10.50 - 4.75 = 5.75" },
                { id: 9, question: "8.3 + 6.4 = ?", answer: "14.7", explanation: "8.3 + 6.4 = 14.7" },
                { id: 10, question: "13.2 - 5.8 = ?", answer: "7.4", explanation: "13.2 - 5.8 = 7.4" },
                { id: 11, question: "2.5 + 7.8 = ?", answer: "10.3", explanation: "2.5 + 7.8 = 10.3" },
                { id: 12, question: "14.6 - 6.25 = ?", answer: "8.35", explanation: "14.60 - 6.25 = 8.35" },
                { id: 13, question: "5.75 + 9.25 = ?", answer: "15", explanation: "5.75 + 9.25 = 15.00" },
                { id: 14, question: "18.9 - 7.45 = ?", answer: "11.45", explanation: "18.90 - 7.45 = 11.45" },
                { id: 15, question: "3.6 + 12.4 = ?", answer: "16", explanation: "3.6 + 12.4 = 16.0" },
                { id: 16, question: "20.5 - 8.75 = ?", answer: "11.75", explanation: "20.50 - 8.75 = 11.75" },
                { id: 17, question: "7.25 + 4.8 = ?", answer: "12.05", explanation: "7.25 + 4.80 = 12.05" },
                { id: 18, question: "16.3 - 9.15 = ?", answer: "7.15", explanation: "16.30 - 9.15 = 7.15" },
                { id: 19, question: "8.9 + 11.2 = ?", answer: "20.1", explanation: "8.9 + 11.2 = 20.1" },
                { id: 20, question: "22.4 - 13.8 = ?", answer: "8.6", explanation: "22.4 - 13.8 = 8.6" }
            ]
        },
        {
            title: "⭐ Perkalian & Pembagian",
            subtitle: "Operasi lanjutan bilangan desimal",
            problems: [
                { id: 21, question: "1.2 × 3 = ?", answer: "3.6", explanation: "1.2 × 3 = 3.6" },
                { id: 22, question: "9.6 ÷ 1.2 = ?", answer: "8", explanation: "9.6 ÷ 1.2 = 8" },
                { id: 23, question: "4.5 × 2.5 = ?", answer: "11.25", explanation: "4.5 × 2.5 = 11.25" },
                { id: 24, question: "8.4 ÷ 0.7 = ?", answer: "12", explanation: "8.4 ÷ 0.7 = 12" },
                { id: 25, question: "3.75 × 4 = ?", answer: "15", explanation: "3.75 × 4 = 15.00" },
                { id: 26, question: "15.6 ÷ 3 = ?", answer: "5.2", explanation: "15.6 ÷ 3 = 5.2" },
                { id: 27, question: "2.5 × 1.6 = ?", answer: "4", explanation: "2.5 × 1.6 = 4.0" },
                { id: 28, question: "7.2 ÷ 0.8 = ?", answer: "9", explanation: "7.2 ÷ 0.8 = 9" },
                { id: 29, question: "0.8 × 0.5 = ?", answer: "0.4", explanation: "0.8 × 0.5 = 0.4" },
                { id: 30, question: "6.3 ÷ 0.9 = ?", answer: "7", explanation: "6.3 ÷ 0.9 = 7" },
                { id: 31, question: "5.25 × 2 = ?", answer: "10.5", explanation: "5.25 × 2 = 10.50" },
                { id: 32, question: "12.8 ÷ 1.6 = ?", answer: "8", explanation: "12.8 ÷ 1.6 = 8" },
                { id: 33, question: "1.75 × 3 = ?", answer: "5.25", explanation: "1.75 × 3 = 5.25" },
                { id: 34, question: "18.9 ÷ 2.1 = ?", answer: "9", explanation: "18.9 ÷ 2.1 = 9" },
                { id: 35, question: "2.4 × 2.5 = ?", answer: "6", explanation: "2.4 × 2.5 = 6.0" },
                { id: 36, question: "14.4 ÷ 0.6 = ?", answer: "24", explanation: "14.4 ÷ 0.6 = 24" },
                { id: 37, question: "0.25 × 8 = ?", answer: "2", explanation: "0.25 × 8 = 2.00" },
                { id: 38, question: "21.6 ÷ 3.6 = ?", answer: "6", explanation: "21.6 ÷ 3.6 = 6" },
                { id: 39, question: "3.6 × 1.5 = ?", answer: "5.4", explanation: "3.6 × 1.5 = 5.4" },
                { id: 40, question: "16.8 ÷ 2.4 = ?", answer: "7", explanation: "16.8 ÷ 2.4 = 7" }
            ]
        },
        {
            title: "📚 Soal Cerita Antariksa",
            subtitle: "Aplikasi matematika dalam konteks luar angkasa",
            problems: [
                {
                    id: 41,
                    question: "Sebuah roket membawa 12.6 ton bahan bakar. Jika dibagi rata ke 3 tangki, berapa ton setiap tangki?",
                    answer: "4.2",
                    explanation: "12.6 ÷ 3 = 4.2 ton per tangki"
                },
                {
                    id: 42,
                    question: "Astronot menempuh 7.5 km dalam 3 jam. Berapa km/jam kecepatannya?",
                    answer: "2.5",
                    explanation: "7.5 ÷ 3 = 2.5 km/jam"
                },
                {
                    id: 43,
                    question: "Satelit mengorbit 4.8 kali sehari. Berapa kali mengorbit dalam 7 hari?",
                    answer: "33.6",
                    explanation: "4.8 × 7 = 33.6 kali"
                },
                {
                    id: 44,
                    question: "Teleskop mengamati 18.4 bintang. Jika 9.7 bintang sudah dipelajari, berapa yang belum?",
                    answer: "8.7",
                    explanation: "18.4 - 9.7 = 8.7 bintang"
                },
                {
                    id: 45,
                    question: "Roket butuh 3.25 liter bahan bakar per jam. Berapa liter untuk 6 jam?",
                    answer: "19.5",
                    explanation: "3.25 × 6 = 19.5 liter"
                },
                {
                    id: 46,
                    question: "Stasiun luar angkasa memiliki 24.5 kg makanan. Jika digunakan 3.5 kg/hari, berapa hari makanan bertahan?",
                    answer: "7",
                    explanation: "24.5 ÷ 3.5 = 7 hari"
                },
                {
                    id: 47,
                    question: "Sebuah planet memiliki diameter 12.750 km. Berapa keliling planet tersebut? (π = 3.14)",
                    answer: "40035",
                    explanation: "Keliling = π × diameter = 3.14 × 12.750 = 40.035 km"
                },
                {
                    id: 48,
                    question: "Astronot minum 0.75 liter air per hari. Berapa liter dalam 2 minggu?",
                    answer: "10.5",
                    explanation: "0.75 × 14 = 10.5 liter"
                },
                {
                    id: 49,
                    question: "Sebuah komet bergerak 8.4 km/detik. Berapa km dalam 2.5 menit?",
                    answer: "1260",
                    explanation: "8.4 × 150 = 1.260 km (2.5 menit = 150 detik)"
                },
                {
                    id: 50,
                    question: "Teleskop memiliki lensa dengan luas 28.26 cm². Berapa jari-jari lensa? (π = 3.14)",
                    answer: "3",
                    explanation: "Luas = πr² → 28.26 = 3.14 × r² → r² = 9 → r = 3 cm"
                }
            ]
        }
    ];

    // Reset jawaban ketika currentGroup berubah
    useEffect(() => {
        setAnswers({});
        setShowResults(false);
    }, [currentGroup]);

    const handleAnswerChange = (id, value) => {
        setAnswers(prev => ({
            ...prev,
            [id]: value
        }));
    };

    const checkAnswers = () => {
        setShowResults(true);
    };

    const resetAnswers = () => {
        setAnswers({});
        setShowResults(false);
    };

    const nextGroup = () => {
        if (currentGroup < problemGroups.length - 1) {
            setCurrentGroup(prev => prev + 1);
        }
    };

    const prevGroup = () => {
        if (currentGroup > 0) {
            setCurrentGroup(prev => prev - 1);
        }
    };

    const currentProblems = problemGroups[currentGroup].problems;
    const allProblems = problemGroups.flatMap(group => group.problems);
    const isLastGroup = currentGroup === problemGroups.length - 1;

    const calculateGroupScore = () => {
        return currentProblems.filter(problem =>
            answers[problem.id]?.trim() === problem.answer
        ).length;
    };

    const calculateTotalScore = () => {
        return allProblems.filter(problem =>
            answers[problem.id]?.trim() === problem.answer
        ).length;
    };

    const allCurrentAnswered = currentProblems.every(problem =>
        answers[problem.id]?.trim() && answers[problem.id]?.trim() !== ''
    );

    return (
        <div className="space-math-container">
            <div className="space-math-content">
                {/* Header dengan tombol kembali */}
                <header className="space-header">
                    <div className="header-main">
                        <div className="title-section">
                            <button
                                className="back-button"
                                onClick={onBack} // Menggunakan prop onBack
                            >
                                ← Kembali
                            </button>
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
                                Bagian {currentGroup + 1} dari {problemGroups.length}
                            </span>
                        </div>
                    </div>
                </header>

                <div className="divider"></div>

                {/* Current Group Info */}
                <div className="group-info">
                    <h2 className="group-title">{problemGroups[currentGroup].title}</h2>
                    <p className="group-subtitle">{problemGroups[currentGroup].subtitle}</p>
                    <p className="problem-count">Total {currentProblems.length} soal</p>
                </div>

                {/* Problems Grid */}
                <div className="problems-container">
                    <div className="problems-grid">
                        {currentProblems.map((problem) => (
                            <div key={problem.id} className="problem-card">
                                <div className="problem-header">
                                    <span className="problem-number">Soal #{problem.id}</span>
                                    <div className="problem-points">+1</div>
                                </div>

                                <div className="question">
                                    {problem.question}
                                </div>

                                <div className="answer-section">
                                    <input
                                        type="text"
                                        className="answer-input"
                                        placeholder="Ketik jawabanmu..."
                                        value={answers[problem.id] || ''}
                                        onChange={(e) => handleAnswerChange(problem.id, e.target.value)}
                                        disabled={showResults}
                                    />

                                    {showResults && (
                                        <div className={`result-feedback ${answers[problem.id]?.trim() === problem.answer ? 'correct' : 'incorrect'
                                            }`}>
                                            <div className="feedback-icon">
                                                {answers[problem.id]?.trim() === problem.answer ? '✓' : '✗'}
                                            </div>
                                            <div className="feedback-content">
                                                {answers[problem.id]?.trim() === problem.answer ? (
                                                    <span className="correct-text">Benar!</span>
                                                ) : (
                                                    <span className="incorrect-text">
                                                        Jawaban: <strong>{problem.answer}</strong>
                                                    </span>
                                                )}
                                                <div className="explanation">{problem.explanation}</div>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="divider"></div>

                {/* Navigation & Actions */}
                <div className="navigation-section">
                    <div className="nav-buttons">
                        <button
                            className="nav-btn prev-btn"
                            onClick={prevGroup}
                            disabled={currentGroup === 0}
                        >
                            ← Level Sebelumnya
                        </button>

                        <div className="action-buttons">
                            {!showResults ? (
                                <button
                                    className="check-btn"
                                    onClick={checkAnswers}
                                    disabled={!allCurrentAnswered}
                                >
                                    🌕 Periksa Jawaban
                                </button>
                            ) : (
                                <div className="results-actions">
                                    <div className="score-display">
                                        <span className="score-text">
                                            Skor: {calculateGroupScore()}/{currentProblems.length}
                                        </span>
                                    </div>
                                    {!isLastGroup ? (
                                        <button className="next-btn" onClick={nextGroup}>
                                            Lanjut Level Berikutnya →
                                        </button>
                                    ) : (
                                        <button className="final-btn" onClick={resetAnswers}>
                                            🚀 Mulai Dari Awal
                                        </button>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <footer className="space-footer">
                    <div className="footer-content">
                        <div className="footer-text">
                            <span className="footer-icon">👨‍🚀</span>
                            Selamat Belajar Matematika!
                        </div>
                        {showResults && isLastGroup && (
                            <div className="total-score">
                                Skor Total: {calculateTotalScore()}/{allProblems.length}
                            </div>
                        )}
                    </div>
                </footer>
            </div>
        </div>
    );
};

export default SpaceMathTheme;