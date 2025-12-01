import React from "react";

export default function Menu({
  onStartLesson,
  onOpenBank,
  onOpenInstructions,
  onOpenTeam,
  onOpenLearningGoals,
}) {
  return (
    <div
      className="relative w-full h-dvh bg-cover bg-center flex items-center justify-center overflow-hidden"
      style={{
        backgroundImage: "url('/assets/images/space-bg.jpg')", // Ganti dengan path background kamu
      }}
    >
      {/* Konten utama */}
      <div className="relative flex flex-col items-center gap-4 z-10 text-center font-[Poppins] w-full max-w-xs px-4">
        {/* Tombol Utama: Yuk Mulai Belajar! */}
        <button
          onClick={() => onStartLesson(1)}
          className="relative w-full py-3 px-6 bg-blue-700 text-white text-xl font-bold rounded-full shadow-[0_4px_8px_rgba(0,0,0,0.1)] transition-transform active:scale-95"
          style={{
            border: "4px solid #D4AF37",
            boxShadow: "0 4px 8px rgba(0,0,0,0.1), inset 0 -2px 0 rgba(0,0,0,0.1)",
          }}
        >
          YUK MULAI BELAJAR!
        </button>

        {/* Tombol CP & TP */}
        <button
          onClick={onOpenLearningGoals}
          className="relative w-full py-3 px-6 bg-blue-700 text-white text-xl font-bold rounded-full shadow-[0_4px_8px_rgba(0,0,0,0.1)] transition-transform active:scale-95"
          style={{
            border: "4px solid #D4AF37",
            boxShadow: "0 4px 8px rgba(0,0,0,0.1), inset 0 -2px 0 rgba(0,0,0,0.1)",
          }}
        >
          CP & TP
        </button>

        {/* Tombol Anggota */}
        <button
          onClick={onOpenTeam}
          className="relative w-full py-3 px-6 bg-blue-700 text-white text-xl font-bold rounded-full shadow-[0_4px_8px_rgba(0,0,0,0.1)] transition-transform active:scale-95"
          style={{
            border: "4px solid #D4AF37",
            boxShadow: "0 4px 8px rgba(0,0,0,0.1), inset 0 -2px 0 rgba(0,0,0,0.1)",
          }}
        >
          ANGOTA
        </button>

        {/* Tombol Kecil: Kumpulan Soal & Petunjuk Penggunaan */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-2 w-full">
          <button
            onClick={onOpenBank}
            className="relative w-full sm:w-1/2 py-2 px-4 bg-blue-700 text-white font-bold rounded-full shadow-[0_4px_8px_rgba(0,0,0,0.1)] transition-transform active:scale-95"
            style={{
              border: "3px solid #D4AF37",
              boxShadow: "0 4px 8px rgba(0,0,0,0.1), inset 0 -2px 0 rgba(0,0,0,0.1)",
            }}
          >
            KUMPULAN SOAL
          </button>

          <button
            onClick={onOpenInstructions}
            className="relative w-full sm:w-1/2 py-2 px-4 bg-blue-700 text-white font-bold rounded-full shadow-[0_4px_8px_rgba(0,0,0,0.1)] transition-transform active:scale-95"
            style={{
              border: "3px solid #D4AF37",
              boxShadow: "0 4px 8px rgba(0,0,0,0.1), inset 0 -2px 0 rgba(0,0,0,0.1)",
            }}
          >
            PETUNJUK PENGGUNAAN
          </button>
        </div>

        {/* Tombol Play Bulat */}
        <div className="mt-6">
          <button
            onClick={() => onStartLesson(1)}
            className="w-20 h-20 rounded-full bg-blue-500 flex items-center justify-center shadow-lg transition-transform active:scale-95"
            style={{
              border: "4px solid #1E40AF",
              boxShadow: "0 6px 12px rgba(0,0,0,0.15), inset 0 -4px 0 rgba(0,0,0,0.1)",
            }}
            aria-label="Mulai pelajaran"
          >
            <svg
              width="32"
              height="32"
              fill="white"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M8 5v14l11-7z" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}