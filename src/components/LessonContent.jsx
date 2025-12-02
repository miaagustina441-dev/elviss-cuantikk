import React, { useState, useEffect } from 'react';

export default function LessonContent({
    category,
    onBackToActivities
}) {
    const [currentSection, setCurrentSection] = useState(0); // 0, 1 = materi; 2+ = soal
    const [currentProblemIndex, setCurrentProblemIndex] = useState(0);
    const [userAnswer, setUserAnswer] = useState('');
    const [showResult, setShowResult] = useState(false);
    const [isCorrect, setIsCorrect] = useState(null);
    const [score, setScore] = useState(0);

    // Data materi dan soal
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
    };

    const lesson = lessonData[category] || lessonData['penjumlahan-pengurangan'];
    const { sections, problems } = lesson;
    const totalSections = sections.length;
    const currentProblem = problems[currentProblemIndex];
    const isLastProblem = currentProblemIndex === problems.length - 1;

    // Reset soal saat kembali ke materi
    useEffect(() => {
        if (currentSection < totalSections) {
            setCurrentProblemIndex(0);
            setUserAnswer('');
            setShowResult(false);
            setIsCorrect(null);
            setScore(0);
        }
    }, [currentSection, totalSections]);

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
                if (!isLastProblem) {
                    setCurrentProblemIndex(prev => prev + 1);
                    setUserAnswer('');
                    setShowResult(false);
                    setIsCorrect(null);
                } else {
                    alert(`🎉 Selesai! Skor: ${score + 1} dari ${problems.length}`);
                    onBackToActivities();
                }
            }, 1000);
        }
    };

    const handleRetry = () => {
        setUserAnswer('');
        setShowResult(false);
        setIsCorrect(null);
    };

    const nextSection = () => {
        if (currentSection < totalSections) {
            setCurrentSection(prev => prev + 1);
        }
    };

    const prevSection = () => {
        if (currentSection > 0) {
            setCurrentSection(prev => prev - 1);
        }
    };

    // Hitung progress: materi + soal
    const totalSteps = totalSections + problems.length;
    const currentStep = currentSection < totalSections 
        ? currentSection + 1 
        : totalSections + currentProblemIndex + 1;

    return (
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
                Progress: {currentStep} / {totalSteps} • 20 Soal
            </div>

            {/* Konten Utama */}
            <div className="relative z-10 w-full max-w-4xl px-6">
                <div style={{
                    borderRadius: '24px',
                    padding: '32px',
                    border: '4px solid #FFD700',
                    backgroundColor: 'white',
                    boxShadow: '0 8px 24px rgba(0,0,0,0.25)'
                }}>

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

                    {/* Tampilkan Materi */}
                    {currentSection < totalSections && (
                        <div style={{
                            borderRadius: '16px',
                            padding: '24px',
                            border: '3px solid #FFD700',
                            backgroundColor: 'white',
                            marginBottom: '24px',
                            boxShadow: '0 6px 18px rgba(0,0,0,0.15)'
                        }}>
                            <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                                <div style={{ fontSize: '32px' }}>{sections[currentSection].image}</div>
                                <div style={{ flex: 1 }}>
                                    <h2 style={{
                                        fontSize: '22px',
                                        fontWeight: 'bold',
                                        color: '#FFD700',
                                        marginBottom: '16px'
                                    }}>
                                        {sections[currentSection].title}
                                    </h2>
                                    <p style={{
                                        fontSize: '16px',
                                        color: '#000',
                                        lineHeight: 1.6,
                                        marginBottom: '16px'
                                    }}>
                                        {sections[currentSection].content}
                                    </p>
                                    {sections[currentSection].example && (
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
                                                {sections[currentSection].example}
                                            </p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Tampilkan Soal Satu per Satu */}
                    {currentSection >= totalSections && (
                        <div className="problem-card" style={{
                            textAlign: 'center',
                            padding: '24px',
                            border: '3px solid #FFD700',
                            borderRadius: '16px',
                            backgroundColor: 'white'
                        }}>
                            <h2 style={{
                                fontSize: '22px',
                                fontWeight: 'bold',
                                color: '#FFD700',
                                marginBottom: '16px'
                            }}>
                                🎯 Soal #{currentProblem.id}
                            </h2>
                            <p style={{
                                fontSize: '18px',
                                fontWeight: 'bold',
                                color: '#000',
                                marginBottom: '24px'
                            }}>
                                {currentProblem.question}
                            </p>

                            <input
                                type="text"
                                style={{
                                    width: '100%',
                                    maxWidth: '300px',
                                    padding: '12px',
                                    borderRadius: '8px',
                                    border: '2px solid #FFD700',
                                    backgroundColor: 'white',
                                    color: '#000',
                                    fontSize: '16px',
                                    fontWeight: 'bold',
                                    outline: 'none',
                                    margin: '0 auto 24px',
                                    display: 'block'
                                }}
                                placeholder="Ketik jawaban..."
                                value={userAnswer}
                                onChange={(e) => setUserAnswer(e.target.value)}
                                disabled={showResult && isCorrect}
                            />

                            {!showResult ? (
                                <button
                                    onClick={handleCheck}
                                    disabled={!userAnswer.trim() || isNaN(parseFloat(userAnswer.trim()))}
                                    style={{
                                        padding: '12px 32px',
                                        borderRadius: '12px',
                                        border: '2px solid #FFD700',
                                        backgroundColor: '#FFD700',
                                        color: '#000',
                                        fontWeight: 'bold',
                                        fontSize: '16px',
                                        cursor: 'pointer',
                                        boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
                                    }}
                                >
                                    ✅ Periksa Jawaban
                                </button>
                            ) : (
                                <div style={{
                                    marginTop: '24px',
                                    padding: '16px',
                                    borderRadius: '12px',
                                    border: `2px solid ${isCorrect ? '#4ade80' : '#f87171'}`,
                                    backgroundColor: isCorrect ? '#f0fdf4' : '#fef2f2'
                                }}>
                                    <div style={{ 
                                        fontSize: '24px', 
                                        marginBottom: '12px',
                                        color: isCorrect ? '#4ade80' : '#f87171'
                                    }}>
                                        {isCorrect ? '✓' : '✗'}
                                    </div>
                                    <div style={{ 
                                        fontWeight: 'bold', 
                                        color: isCorrect ? '#4ade80' : '#f87171',
                                        marginBottom: '12px'
                                    }}>
                                        {isCorrect ? 'Benar!' : `Jawaban: ${currentProblem.answer}`}
                                    </div>
                                    <div style={{ color: '#666', fontSize: '14px' }}>
                                        {currentProblem.explanation}
                                    </div>
                                    {!isCorrect && (
                                        <button
                                            onClick={handleRetry}
                                            style={{
                                                marginTop: '16px',
                                                padding: '8px 24px',
                                                borderRadius: '8px',
                                                border: '1px solid #ccc',
                                                backgroundColor: 'white',
                                                color: '#000',
                                                fontWeight: 'bold',
                                                cursor: 'pointer'
                                            }}
                                        >
                                            🔁 Coba Lagi
                                        </button>
                                    )}
                                </div>
                            )}
                        </div>
                    )}

                    {/* Navigasi */}
                    <div style={{ 
                        display: 'flex', 
                        justifyContent: 'space-between', 
                        alignItems: 'center',
                        marginTop: '24px'
                    }}>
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

                        {currentSection < totalSections ? (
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
                                {currentSection === totalSections - 1 ? 'Mulai Soal →' : 'Lanjut →'}
                            </button>
                        ) : (
                            <div style={{ 
                                color: '#666', 
                                fontStyle: 'italic' 
                            }}>
                                {isLastProblem ? 'Soal terakhir!' : 'Soal berikutnya muncul otomatis jika benar'}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}