import React, { useState } from 'react';

export default function LessonContent({
    activityId,
    category,
    onBackToActivities,
    onBackToMenu
}) {
    const [currentSection, setCurrentSection] = useState(0);
    const [answers, setAnswers] = useState({});
    const [showResults, setShowResults] = useState(false);

    // Data materi dan soal berdasarkan kategori
    const lessonData = {
        'penjumlahan-pengurangan': {
            title: "Penjumlahan & Pengurangan Bilangan Desimal",
            sections: [
                {
                    title: "Pengertian Bilangan Desimal",
                    content: "Bilangan desimal adalah bilangan yang menggunakan titik desimal (.) untuk memisahkan bagian bulat dan bagian pecahan.",
                    example: "3.25 (3 bagian bulat, 25 bagian pecahan)\n0.75 (0 bagian bulat, 75 bagian pecahan)\n12.5 (12 bagian bulat, 5 bagian pecahan)",
                    image: "🔢"
                },
                {
                    title: "Cara Penjumlahan & Pengurangan",
                    content: "Sejajarkan tanda desimal, lalu operasikan seperti bilangan biasa dari kanan ke kiri.",
                    example: "Penjumlahan: 2.5 + 3.7 = 6.2\nPengurangan: 8.5 - 3.2 = 5.3",
                    image: "➕➖"
                }
            ],
            problems: [
                { id: 1, question: "2.5 + 3.7 = ?", answer: "6.2", explanation: "2.5 + 3.7 = 6.2" },
                { id: 2, question: "4.8 + 1.9 = ?", answer: "6.7", explanation: "4.8 + 1.9 = 6.7" },
                // ... (soal lain tetap sama)
            ]
        },
        'perkalian-pembagian': {
            title: "Perkalian & Pembagian Bilangan Desimal",
            sections: [
                {
                    title: "Konsep Perkalian Desimal",
                    content: "Kalikan seperti bilangan bulat, lalu tempatkan titik desimal berdasarkan total angka di belakang koma.",
                    example: "2.5 × 3 = 7.5\n(1 angka desimal × 0 angka desimal = 1 angka desimal)",
                    image: "✖️"
                },
                {
                    title: "Konsep Pembagian Desimal",
                    content: "Geser titik desimal pembagi hingga menjadi bulat, lalu bagi seperti biasa.",
                    example: "8.4 ÷ 0.7 = 12\n(84 ÷ 7 = 12)",
                    image: "➗"
                }
            ],
            problems: [
                { id: 1, question: "2.5 × 4 = ?", answer: "10", explanation: "2.5 × 4 = 10.0" },
                // ... (soal lain tetap sama)
            ]
        },
        'soal-cerita': {
            title: "Soal Cerita Bilangan Desimal",
            sections: [
                {
                    title: "Memahami Soal Cerita",
                    content: "Baca soal dengan teliti dan identifikasi informasi bilangan desimal yang diberikan.",
                    example: "Ibu beli 2.5 kg gula dan 1.75 kg tepung. Total berat?",
                    image: "📖"
                },
                {
                    title: "Membuat Model Matematika",
                    content: "Ubah cerita menjadi operasi matematika yang sesuai.",
                    example: "2.5 + 1.75 = 4.25 kg",
                    image: "🧮"
                }
            ],
            problems: [
                { id: 1, question: "Ibu membeli 2.5 kg gula dan 1.75 kg tepung. Berapa total berat belanjaan?", answer: "4.25", explanation: "2.5 + 1.75 = 4.25 kg" },
                // ... (soal lain tetap sama)
            ]
        }
    };

    const lesson = lessonData[category];
    const currentContent = lesson.sections[currentSection];
    const allAnswered = lesson.problems.every(problem =>
        answers[problem.id]?.trim() && answers[problem.id]?.trim() !== ''
    );

    const nextSection = () => {
        if (currentSection < lesson.sections.length) {
            setCurrentSection(currentSection + 1);
        }
    };

    const prevSection = () => {
        if (currentSection > 0) {
            setCurrentSection(currentSection - 1);
        }
    };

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

    const calculateScore = () => {
        return lesson.problems.filter(problem =>
            answers[problem.id]?.trim() === problem.answer
        ).length;
    };

    const totalSections = lesson.sections.length + 1;

    return (
        // ✅ Container utama: TRANSPARAN agar latar angkasa terlihat
        <div className="relative w-full min-h-screen flex items-center justify-center overflow-y-auto py-8"
             style={{ background: 'transparent' }}>

            {/* Tombol Kembali */}
            <div className="absolute top-6 left-6 z-20">
                <button
                    onClick={onBackToActivities}
                    style={{
                        width: '48px',
                        height: '48px',
                        backgroundColor: '#1e3a8a',
                        color: 'white',
                        borderRadius: '9999px',
                        border: '2px solid #FFD700',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontWeight: 'bold',
                        fontSize: '20px',
                        boxShadow: '0 4px 12px rgba(0,0,0,0.3)'
                    }}
                >
                    ←
                </button>
            </div>

            {/* Progress Bar */}
            <div className="absolute top-6 right-6 z-20"
                 style={{
                     backgroundColor: '#1e3a8a',
                     color: 'white',
                     borderRadius: '9999px',
                     padding: '8px 16px',
                     border: '2px solid #FFD700',
                     fontWeight: 'bold',
                     fontSize: '14px'
                 }}>
                Progress: {currentSection + 1} / {totalSections} • 20 Soal
            </div>

            {/* Konten Utama — SOLID PUTIH */}
            <div className="relative z-10 w-full max-w-6xl px-6">
                <div style={{
                    borderRadius: '24px',
                    padding: '32px',
                    border: '4px solid #FFD700',
                    backgroundColor: 'white',
                    boxShadow: '0 8px 24px rgba(0,0,0,0.25)'
                }}>

                    {/* Header */}
                    <div className="text-center mb-8">
                        <h1 style={{
                            fontSize: '28px',
                            fontWeight: 'bold',
                            color: '#000',
                            marginBottom: '8px'
                        }}>
                            {lesson.title}
                        </h1>
                        <div style={{
                            width: '64px',
                            height: '4px',
                            backgroundColor: '#FFD700',
                            borderRadius: '9999px',
                            margin: '0 auto 16px'
                        }}></div>
                    </div>

                    {/* Materi */}
                    {currentSection < lesson.sections.length && (
                        <div style={{
                            borderRadius: '16px',
                            padding: '24px',
                            border: '3px solid #FFD700',
                            backgroundColor: 'white',
                            marginBottom: '24px',
                            boxShadow: '0 6px 18px rgba(0,0,0,0.15)'
                        }}>
                            <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                                <div style={{ fontSize: '32px' }}>{currentContent.image}</div>
                                <div style={{ flex: 1 }}>
                                    <h2 style={{
                                        fontSize: '22px',
                                        fontWeight: 'bold',
                                        color: '#FFD700',
                                        marginBottom: '16px'
                                    }}>
                                        {currentContent.title}
                                    </h2>
                                    <p style={{
                                        fontSize: '16px',
                                        color: '#000',
                                        lineHeight: 1.6,
                                        marginBottom: '16px'
                                    }}>
                                        {currentContent.content}
                                    </p>

                                    {currentContent.example && (
                                        <div style={{
                                            backgroundColor: '#f9f9f9',
                                            padding: '16px',
                                            borderRadius: '12px',
                                            border: '1px solid #FFD700',
                                            marginBottom: '16px'
                                        }}>
                                            <p style={{
                                                color: '#FFD700',
                                                fontWeight: 'bold',
                                                marginBottom: '8px'
                                            }}>Contoh:</p>
                                            <p style={{
                                                color: '#000',
                                                fontFamily: 'monospace',
                                                whiteSpace: 'pre-line',
                                                fontSize: '16px'
                                            }}>
                                                {currentContent.example}
                                            </p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Soal */}
                    {currentSection === lesson.sections.length && (
                        <div style={{ marginBottom: '24px' }}>
                            <h2 style={{
                                fontSize: '22px',
                                fontWeight: 'bold',
                                color: '#FFD700',
                                textAlign: 'center',
                                marginBottom: '24px'
                            }}>
                                🎯 Latihan Soal - {lesson.title}
                            </h2>

                            <div style={{
                                display: 'grid',
                                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                                gap: '16px'
                            }}>
                                {lesson.problems.map((problem) => (
                                    <div key={problem.id} style={{
                                        borderRadius: '12px',
                                        padding: '16px',
                                        border: '3px solid #FFD700',
                                        backgroundColor: 'white',
                                        boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                                    }}>
                                        <div style={{
                                            display: 'flex',
                                            justifyContent: 'space-between',
                                            marginBottom: '12px'
                                        }}>
                                            <span style={{
                                                backgroundColor: '#f0f0f0',
                                                color: '#000',
                                                padding: '4px 12px',
                                                borderRadius: '9999px',
                                                fontSize: '12px',
                                                fontWeight: 'bold'
                                            }}>
                                                Soal #{problem.id}
                                            </span>
                                            <span style={{
                                                backgroundColor: '#f0f0f0',
                                                color: '#FFD700',
                                                padding: '4px 8px',
                                                borderRadius: '6px',
                                                fontSize: '12px',
                                                fontWeight: 'bold'
                                            }}>
                                                +1
                                            </span>
                                        </div>

                                        <div style={{
                                            fontSize: '16px',
                                            fontWeight: 'bold',
                                            color: '#000',
                                            marginBottom: '12px'
                                        }}>
                                            {problem.question}
                                        </div>

                                        <input
                                            type="text"
                                            style={{
                                                width: '100%',
                                                padding: '12px',
                                                borderRadius: '8px',
                                                border: '2px solid #FFD700',
                                                backgroundColor: 'white',
                                                color: '#000',
                                                fontSize: '16px',
                                                fontWeight: 'bold',
                                                outline: 'none'
                                            }}
                                            placeholder="Ketik jawaban..."
                                            value={answers[problem.id] || ''}
                                            onChange={(e) => handleAnswerChange(problem.id, e.target.value)}
                                            disabled={showResults}
                                        />

                                        {showResults && (
                                            <div style={{
                                                marginTop: '12px',
                                                padding: '12px',
                                                borderRadius: '8px',
                                                border: `2px solid ${answers[problem.id]?.trim() === problem.answer ? '#4ade80' : '#f87171'}`,
                                                backgroundColor: answers[problem.id]?.trim() === problem.answer ? '#f0fdf4' : '#fef2f2'
                                            }}>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                                                    <span style={{ 
                                                        fontSize: '18px', 
                                                        color: answers[problem.id]?.trim() === problem.answer ? '#4ade80' : '#f87171' 
                                                    }}>
                                                        {answers[problem.id]?.trim() === problem.answer ? '✓' : '✗'}
                                                    </span>
                                                    <span style={{ 
                                                        fontWeight: 'bold', 
                                                        color: answers[problem.id]?.trim() === problem.answer ? '#4ade80' : '#f87171' 
                                                    }}>
                                                        {answers[problem.id]?.trim() === problem.answer ? 'Benar!' : `Jawaban: ${problem.answer}`}
                                                    </span>
                                                </div>
                                                <div style={{ color: '#666', fontSize: '14px' }}>
                                                    {problem.explanation}
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Tombol Navigasi */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <button
                            onClick={prevSection}
                            disabled={currentSection === 0}
                            style={{
                                padding: '12px 24px',
                                borderRadius: '12px',
                                border: '2px solid #FFD700',
                                backgroundColor: currentSection === 0 ? '#e0e0e0' : 'white',
                                color: currentSection === 0 ? '#999' : '#000',
                                fontWeight: 'bold',
                                cursor: currentSection === 0 ? 'not-allowed' : 'pointer',
                                boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
                            }}
                        >
                            ← Sebelumnya
                        </button>

                        {currentSection < lesson.sections.length ? (
                            <button
                                onClick={nextSection}
                                style={{
                                    padding: '12px 24px',
                                    borderRadius: '12px',
                                    border: '2px solid #FFD700',
                                    backgroundColor: '#FFD700',
                                    color: '#000',
                                    fontWeight: 'bold',
                                    boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                                    cursor: 'pointer'
                                }}
                            >
                                {currentSection === lesson.sections.length - 1 ? 'Mulai Soal →' : 'Lanjut →'}
                            </button>
                        ) : (
                            <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                                {!showResults ? (
                                    <button
                                        onClick={checkAnswers}
                                        disabled={!allAnswered}
                                        style={{
                                            padding: '12px 24px',
                                            borderRadius: '12px',
                                            border: '2px solid #FFD700',
                                            backgroundColor: allAnswered ? '#FFD700' : '#e0e0e0',
                                            color: allAnswered ? '#000' : '#999',
                                            fontWeight: 'bold',
                                            fontSize: '16px',
                                            cursor: allAnswered ? 'pointer' : 'not-allowed',
                                            boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
                                        }}
                                    >
                                        ✅ Periksa Jawaban
                                    </button>
                                ) : (
                                    <>
                                        <div style={{
                                            padding: '8px 24px',
                                            borderRadius: '9999px',
                                            border: '2px solid #FFD700',
                                            backgroundColor: '#f0f0f0',
                                            color: '#000',
                                            fontWeight: 'bold'
                                        }}>
                                            Skor: {calculateScore()}/20
                                        </div>
                                        <button
                                            onClick={resetAnswers}
                                            style={{
                                                padding: '12px 24px',
                                                borderRadius: '12px',
                                                border: '2px solid #ccc',
                                                backgroundColor: 'white',
                                                color: '#000',
                                                fontWeight: 'bold',
                                                boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                                                cursor: 'pointer'
                                            }}
                                        >
                                            🔄 Coba Lagi
                                        </button>
                                    </>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}