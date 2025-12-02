// src/components/SoalBilanganDesimal.jsx
import React, { useState, useEffect } from 'react';

const SoalBilanganDesimal = ({ onBack }) => {
    const [answers, setAnswers] = useState({});
    const [showResults, setShowResults] = useState(false);
    const [currentCategory, setCurrentCategory] = useState(0);
    const [animationStates, setAnimationStates] = useState({}); // <-- ANIMASI

    // BANK SOAL LENGKAP BILANGAN DESIMAL
    const soalKategori = [
        {
            title: "➕ PENJUMLAHAN DESIMAL",
            subtitle: "Operasi penjumlahan bilangan desimal",
            problems: [
                { id: 1, question: "2.5 + 3.7 = ?", answer: "6.2", explanation: "2.5 + 3.7 = 6.2" },
                { id: 2, question: "4.8 + 1.9 = ?", answer: "6.7", explanation: "4.8 + 1.9 = 6.7" },
                { id: 3, question: "7.25 + 3.15 = ?", answer: "10.4", explanation: "7.25 + 3.15 = 10.40" },
                { id: 4, question: "12.6 + 8.4 = ?", answer: "21", explanation: "12.6 + 8.4 = 21.0" },
                { id: 5, question: "5.75 + 2.25 = ?", answer: "8", explanation: "5.75 + 2.25 = 8.00" },
                { id: 6, question: "9.3 + 6.8 = ?", answer: "16.1", explanation: "9.3 + 6.8 = 16.1" },
                { id: 7, question: "15.4 + 7.9 = ?", answer: "23.3", explanation: "15.4 + 7.9 = 23.3" },
                { id: 8, question: "3.125 + 4.875 = ?", answer: "8", explanation: "3.125 + 4.875 = 8.000" },
                { id: 9, question: "11.7 + 9.3 = ?", answer: "21", explanation: "11.7 + 9.3 = 21.0" },
                { id: 10, question: "6.45 + 3.55 = ?", answer: "10", explanation: "6.45 + 3.55 = 10.00" },
                { id: 11, question: "8.9 + 7.6 = ?", answer: "16.5", explanation: "8.9 + 7.6 = 16.5" },
                { id: 12, question: "14.25 + 5.75 = ?", answer: "20", explanation: "14.25 + 5.75 = 20.00" },
                { id: 13, question: "3.8 + 2.4 = ?", answer: "6.2", explanation: "3.8 + 2.4 = 6.2" },
                { id: 14, question: "10.6 + 4.9 = ?", answer: "15.5", explanation: "10.6 + 4.9 = 15.5" },
                { id: 15, question: "7.125 + 2.875 = ?", answer: "10", explanation: "7.125 + 2.875 = 10.000" },
                { id: 16, question: "18.3 + 6.7 = ?", answer: "25", explanation: "18.3 + 6.7 = 25.0" },
                { id: 17, question: "5.67 + 4.33 = ?", answer: "10", explanation: "5.67 + 4.33 = 10.00" },
                { id: 18, question: "9.8 + 3.2 = ?", answer: "13", explanation: "9.8 + 3.2 = 13.0" },
                { id: 19, question: "12.45 + 7.55 = ?", answer: "20", explanation: "12.45 + 7.55 = 20.00" },
                { id: 20, question: "6.9 + 8.1 = ?", answer: "15", explanation: "6.9 + 8.1 = 15.0" },
                { id: 21, question: "4.375 + 5.625 = ?", answer: "10", explanation: "4.375 + 5.625 = 10.000" },
                { id: 22, question: "13.7 + 9.3 = ?", answer: "23", explanation: "13.7 + 9.3 = 23.0" },
                { id: 23, question: "8.25 + 6.75 = ?", answer: "15", explanation: "8.25 + 6.75 = 15.00" },
                { id: 24, question: "11.4 + 5.6 = ?", answer: "17", explanation: "11.4 + 5.6 = 17.0" },
                { id: 25, question: "7.89 + 2.11 = ?", answer: "10", explanation: "7.89 + 2.11 = 10.00" }
            ]
        },
        {
            title: "➖ PENGURANGAN DESIMAL",
            subtitle: "Operasi pengurangan bilangan desimal",
            problems: [
                { id: 26, question: "8.5 - 3.2 = ?", answer: "5.3", explanation: "8.5 - 3.2 = 5.3" },
                { id: 27, question: "12.7 - 4.9 = ?", answer: "7.8", explanation: "12.7 - 4.9 = 7.8" },
                { id: 28, question: "15.8 - 6.3 = ?", answer: "9.5", explanation: "15.8 - 6.3 = 9.5" },
                { id: 29, question: "20.4 - 11.6 = ?", answer: "8.8", explanation: "20.4 - 11.6 = 8.8" },
                { id: 30, question: "9.75 - 3.25 = ?", answer: "6.5", explanation: "9.75 - 3.25 = 6.50" },
                { id: 31, question: "18.9 - 7.4 = ?", answer: "11.5", explanation: "18.9 - 7.4 = 11.5" },
                { id: 32, question: "14.2 - 5.8 = ?", answer: "8.4", explanation: "14.2 - 5.8 = 8.4" },
                { id: 33, question: "25.6 - 13.9 = ?", answer: "11.7", explanation: "25.6 - 13.9 = 11.7" },
                { id: 34, question: "8.125 - 4.375 = ?", answer: "3.75", explanation: "8.125 - 4.375 = 3.750" },
                { id: 35, question: "30.5 - 12.7 = ?", answer: "17.8", explanation: "30.5 - 12.7 = 17.8" },
                { id: 36, question: "16.8 - 9.3 = ?", answer: "7.5", explanation: "16.8 - 9.3 = 7.5" },
                { id: 37, question: "22.4 - 15.6 = ?", answer: "6.8", explanation: "22.4 - 15.6 = 6.8" },
                { id: 38, question: "11.9 - 4.5 = ?", answer: "7.4", explanation: "11.9 - 4.5 = 7.4" },
                { id: 39, question: "28.7 - 19.8 = ?", answer: "8.9", explanation: "28.7 - 19.8 = 8.9" },
                { id: 40, question: "13.45 - 6.75 = ?", answer: "6.7", explanation: "13.45 - 6.75 = 6.70" },
                { id: 41, question: "35.2 - 17.9 = ?", answer: "17.3", explanation: "35.2 - 17.9 = 17.3" },
                { id: 42, question: "19.6 - 8.4 = ?", answer: "11.2", explanation: "19.6 - 8.4 = 11.2" },
                { id: 43, question: "24.8 - 13.2 = ?", answer: "11.6", explanation: "24.8 - 13.2 = 11.6" },
                { id: 44, question: "10.75 - 3.25 = ?", answer: "7.5", explanation: "10.75 - 3.25 = 7.50" },
                { id: 45, question: "42.9 - 28.4 = ?", answer: "14.5", explanation: "42.9 - 28.4 = 14.5" },
                { id: 46, question: "15.3 - 7.8 = ?", answer: "7.5", explanation: "15.3 - 7.8 = 7.5" },
                { id: 47, question: "33.6 - 19.7 = ?", answer: "13.9", explanation: "33.6 - 19.7 = 13.9" },
                { id: 48, question: "21.4 - 12.9 = ?", answer: "8.5", explanation: "21.4 - 12.9 = 8.5" },
                { id: 49, question: "27.8 - 14.3 = ?", answer: "13.5", explanation: "27.8 - 14.3 = 13.5" },
                { id: 50, question: "38.5 - 22.6 = ?", answer: "15.9", explanation: "38.5 - 22.6 = 15.9" }
            ]
        },
        {
            title: "✖️ PERKALIAN DESIMAL",
            subtitle: "Operasi perkalian bilangan desimal",
            problems: [
                { id: 51, question: "2.5 × 4 = ?", answer: "10", explanation: "2.5 × 4 = 10.0" },
                { id: 52, question: "3.2 × 1.5 = ?", answer: "4.8", explanation: "3.2 × 1.5 = 4.80" },
                { id: 53, question: "4.8 × 2.5 = ?", answer: "12", explanation: "4.8 × 2.5 = 12.00" },
                { id: 54, question: "1.25 × 8 = ?", answer: "10", explanation: "1.25 × 8 = 10.00" },
                { id: 55, question: "6.4 × 0.5 = ?", answer: "3.2", explanation: "6.4 × 0.5 = 3.20" },
                { id: 56, question: "7.5 × 1.2 = ?", answer: "9", explanation: "7.5 × 1.2 = 9.00" },
                { id: 57, question: "2.8 × 3.5 = ?", answer: "9.8", explanation: "2.8 × 3.5 = 9.80" },
                { id: 58, question: "5.6 × 2.5 = ?", answer: "14", explanation: "5.6 × 2.5 = 14.00" },
                { id: 59, question: "3.75 × 4 = ?", answer: "15", explanation: "3.75 × 4 = 15.00" },
                { id: 60, question: "8.4 × 0.25 = ?", answer: "2.1", explanation: "8.4 × 0.25 = 2.100" },
                { id: 61, question: "9.6 × 1.5 = ?", answer: "14.4", explanation: "9.6 × 1.5 = 14.40" },
                { id: 62, question: "4.2 × 3.8 = ?", answer: "15.96", explanation: "4.2 × 3.8 = 15.96" },
                { id: 63, question: "7.8 × 2.5 = ?", answer: "19.5", explanation: "7.8 × 2.5 = 19.50" },
                { id: 64, question: "1.6 × 6.25 = ?", answer: "10", explanation: "1.6 × 6.25 = 10.000" },
                { id: 65, question: "5.5 × 4.4 = ?", answer: "24.2", explanation: "5.5 × 4.4 = 24.20" },
                { id: 66, question: "3.3 × 3.3 = ?", answer: "10.89", explanation: "3.3 × 3.3 = 10.89" },
                { id: 67, question: "8.8 × 1.25 = ?", answer: "11", explanation: "8.8 × 1.25 = 11.000" },
                { id: 68, question: "6.7 × 2.5 = ?", answer: "16.75", explanation: "6.7 × 2.5 = 16.75" },
                { id: 69, question: "4.9 × 3.2 = ?", answer: "15.68", explanation: "4.9 × 3.2 = 15.68" },
                { id: 70, question: "9.9 × 0.5 = ?", answer: "4.95", explanation: "9.9 × 0.5 = 4.95" },
                { id: 71, question: "2.4 × 4.5 = ?", answer: "10.8", explanation: "2.4 × 4.5 = 10.80" },
                { id: 72, question: "7.2 × 3.75 = ?", answer: "27", explanation: "7.2 × 3.75 = 27.000" },
                { id: 73, question: "5.8 × 2.2 = ?", answer: "12.76", explanation: "5.8 × 2.2 = 12.76" },
                { id: 74, question: "8.6 × 1.8 = ?", answer: "15.48", explanation: "8.6 × 1.8 = 15.48" },
                { id: 75, question: "3.6 × 4.8 = ?", answer: "17.28", explanation: "3.6 × 4.8 = 17.28" }
            ]
        },
        {
            title: "➗ PEMBAGIAN DESIMAL",
            subtitle: "Operasi pembagian bilangan desimal",
            problems: [
                { id: 76, question: "8.4 ÷ 2 = ?", answer: "4.2", explanation: "8.4 ÷ 2 = 4.2" },
                { id: 77, question: "12.6 ÷ 3 = ?", answer: "4.2", explanation: "12.6 ÷ 3 = 4.2" },
                { id: 78, question: "15.8 ÷ 2 = ?", answer: "7.9", explanation: "15.8 ÷ 2 = 7.9" },
                { id: 79, question: "9.6 ÷ 1.2 = ?", answer: "8", explanation: "9.6 ÷ 1.2 = 8" },
                { id: 80, question: "18.9 ÷ 2.1 = ?", answer: "9", explanation: "18.9 ÷ 2.1 = 9" },
                { id: 81, question: "7.2 ÷ 0.8 = ?", answer: "9", explanation: "7.2 ÷ 0.8 = 9" },
                { id: 82, question: "25.6 ÷ 3.2 = ?", answer: "8", explanation: "25.6 ÷ 3.2 = 8" },
                { id: 83, question: "14.4 ÷ 1.2 = ?", answer: "12", explanation: "14.4 ÷ 1.2 = 12" },
                { id: 84, question: "33.6 ÷ 4.2 = ?", answer: "8", explanation: "33.6 ÷ 4.2 = 8" },
                { id: 85, question: "21.6 ÷ 3.6 = ?", answer: "6", explanation: "21.6 ÷ 3.6 = 6" },
                { id: 86, question: "16.8 ÷ 2.4 = ?", answer: "7", explanation: "16.8 ÷ 2.4 = 7" },
                { id: 87, question: "27.3 ÷ 3.9 = ?", answer: "7", explanation: "27.3 ÷ 3.9 = 7" },
                { id: 88, question: "45.5 ÷ 6.5 = ?", answer: "7", explanation: "45.5 ÷ 6.5 = 7" },
                { id: 89, question: "38.4 ÷ 4.8 = ?", answer: "8", explanation: "38.4 ÷ 4.8 = 8" },
                { id: 90, question: "52.5 ÷ 7.5 = ?", answer: "7", explanation: "52.5 ÷ 7.5 = 7" },
                { id: 91, question: "63.7 ÷ 9.1 = ?", answer: "7", explanation: "63.7 ÷ 9.1 = 7" },
                { id: 92, question: "28.8 ÷ 3.6 = ?", answer: "8", explanation: "28.8 ÷ 3.6 = 8" },
                { id: 93, question: "42.3 ÷ 4.7 = ?", answer: "9", explanation: "42.3 ÷ 4.7 = 9" },
                { id: 94, question: "56.7 ÷ 6.3 = ?", answer: "9", explanation: "56.7 ÷ 6.3 = 9" },
                { id: 95, question: "72.9 ÷ 8.1 = ?", answer: "9", explanation: "72.9 ÷ 8.1 = 9" },
                { id: 96, question: "35.2 ÷ 4.4 = ?", answer: "8", explanation: "35.2 ÷ 4.4 = 8" },
                { id: 97, question: "48.6 ÷ 5.4 = ?", answer: "9", explanation: "48.6 ÷ 5.4 = 9" },
                { id: 98, question: "64.8 ÷ 7.2 = ?", answer: "9", explanation: "64.8 ÷ 7.2 = 9" },
                { id: 99, question: "81.9 ÷ 9.1 = ?", answer: "9", explanation: "81.9 ÷ 9.1 = 9" },
                { id: 100, question: "54.4 ÷ 6.8 = ?", answer: "8", explanation: "54.4 ÷ 6.8 = 8" }
            ]
        },
        {
            title: "📚 SOAL CERITA DESIMAL",
            subtitle: "Aplikasi bilangan desimal dalam kehidupan",
            problems: [
                {
                    id: 101,
                    question: "Ibu membeli 2.5 kg gula dan 1.75 kg tepung. Berapa total berat belanjaan?",
                    answer: "4.25",
                    explanation: "2.5 + 1.75 = 4.25 kg"
                },
                {
                    id: 102,
                    question: "Sebuah pita panjangnya 3.8 meter. Dipotong 1.25 meter. Berapa sisa pita?",
                    answer: "2.55",
                    explanation: "3.8 - 1.25 = 2.55 meter"
                },
                {
                    id: 103,
                    question: "Harga 1 buku Rp 12.500. Berapa harga 3 buku?",
                    answer: "37500",
                    explanation: "12.500 × 3 = 37.500"
                },
                {
                    id: 104,
                    question: "Sebuah mobil menempuh 225.5 km dengan 18.5 liter bensin. Berapa km/liter?",
                    answer: "12.19",
                    explanation: "225.5 ÷ 18.5 = 12.19 km/liter"
                },
                {
                    id: 105,
                    question: "Panjang ruangan 4.75 meter, lebar 3.25 meter. Berapa keliling ruangan?",
                    answer: "16",
                    explanation: "2 × (4.75 + 3.25) = 2 × 8 = 16 meter"
                },
                {
                    id: 106,
                    question: "Sebuah ember berisi 8.5 liter air. Digunakan 3.75 liter. Berapa sisa air?",
                    answer: "4.75",
                    explanation: "8.5 - 3.75 = 4.75 liter"
                },
                {
                    id: 107,
                    question: "Harga 1 kg apel Rp 15.750. Berapa harga 2.5 kg apel?",
                    answer: "39375",
                    explanation: "15.750 × 2.5 = 39.375"
                },
                {
                    id: 108,
                    question: "Seorang pelari menempuh 42.195 km dalam 3.5 jam. Berapa km/jam rata-rata?",
                    answer: "12.055",
                    explanation: "42.195 ÷ 3.5 = 12.055 km/jam"
                },
                {
                    id: 109,
                    question: "Sebuah kue dipotong 8 bagian sama besar. Berapa desimal setiap bagian?",
                    answer: "0.125",
                    explanation: "1 ÷ 8 = 0.125"
                },
                {
                    id: 110,
                    question: "Ibu membeli 3.5 meter kain, harga per meter Rp 25.000. Berapa total harga?",
                    answer: "87500",
                    explanation: "25.000 × 3.5 = 87.500"
                },
                {
                    id: 111,
                    question: "Sebuah aquarium berisi 45.75 liter air. Ditambah 12.5 liter. Berapa total?",
                    answer: "58.25",
                    explanation: "45.75 + 12.5 = 58.25 liter"
                },
                {
                    id: 112,
                    question: "Harga 1 pensil Rp 2.750. Uang Rp 20.000 bisa beli berapa pensil?",
                    answer: "7",
                    explanation: "20.000 ÷ 2.750 = 7.27 → 7 pensil"
                },
                {
                    id: 113,
                    question: "Berat badan Andi 45.8 kg, Budi 42.35 kg. Berapa selisih berat mereka?",
                    answer: "3.45",
                    explanation: "45.8 - 42.35 = 3.45 kg"
                },
                {
                    id: 114,
                    question: "Sebuah lapangan panjang 75.5 m, lebar 48.75 m. Berapa luasnya?",
                    answer: "3680.625",
                    explanation: "75.5 × 48.75 = 3.680,625 m²"
                },
                {
                    id: 115,
                    question: "3.5 lusin buku sama dengan berapa buah?",
                    answer: "42",
                    explanation: "3.5 × 12 = 42 buah"
                },
                {
                    id: 116,
                    question: "Kecepatan 72 km/jam = ... m/detik",
                    answer: "20",
                    explanation: "72 ÷ 3.6 = 20 m/detik"
                },
                {
                    id: 117,
                    question: "Suhu 25.5°C naik 3.75°C. Berapa suhu sekarang?",
                    answer: "29.25",
                    explanation: "25.5 + 3.75 = 29.25°C"
                },
                {
                    id: 118,
                    question: "Uang Rp 50.000, belanja Rp 37.250. Berapa kembalian?",
                    answer: "12750",
                    explanation: "50.000 - 37.250 = 12.750"
                },
                {
                    id: 119,
                    question: "Sebuah drum berisi 125.75 liter minyak. Diambil 48.5 liter. Berapa sisa?",
                    answer: "77.25",
                    explanation: "125.75 - 48.5 = 77.25 liter"
                },
                {
                    id: 120,
                    question: "Panjang papan 4.8 meter dipotong 6 bagian sama. Berapa panjang tiap potong?",
                    answer: "0.8",
                    explanation: "4.8 ÷ 6 = 0.8 meter"
                },
                {
                    id: 121,
                    question: "Harga 1 liter bensin Rp 7.850. Berapa harga 12.5 liter?",
                    answer: "98125",
                    explanation: "7.850 × 12.5 = 98.125"
                },
                {
                    id: 122,
                    question: "Berat 1 karung beras 50.25 kg. Berapa berat 8 karung?",
                    answer: "402",
                    explanation: "50.25 × 8 = 402 kg"
                },
                {
                    id: 123,
                    question: "Jarak 180 km ditempuh dalam 2.25 jam. Berapa km/jam?",
                    answer: "80",
                    explanation: "180 ÷ 2.25 = 80 km/jam"
                },
                {
                    id: 124,
                    question: "Luas kebun 256.8 m², panjang 16.05 m. Berapa lebarnya?",
                    answer: "16",
                    explanation: "256.8 ÷ 16.05 = 16 meter"
                },
                {
                    id: 125,
                    question: "3/4 + 0.25 = ... (dalam desimal)",
                    answer: "1",
                    explanation: "0.75 + 0.25 = 1.00"
                }
            ]
        },
        {
            title: "🔢 CAMPURAN OPERASI DESIMAL",
            subtitle: "Gabungan berbagai operasi bilangan desimal",
            problems: [
                { id: 126, question: "2.5 + 3.7 - 1.2 = ?", answer: "5", explanation: "2.5 + 3.7 = 6.2 - 1.2 = 5.0" },
                { id: 127, question: "4.8 × 2 + 3.2 = ?", answer: "12.8", explanation: "4.8 × 2 = 9.6 + 3.2 = 12.8" },
                { id: 128, question: "(5.6 + 2.4) ÷ 2 = ?", answer: "4", explanation: "5.6 + 2.4 = 8 ÷ 2 = 4" },
                { id: 129, question: "7.5 - 2.3 × 2 = ?", answer: "2.9", explanation: "2.3 × 2 = 4.6, 7.5 - 4.6 = 2.9" },
                { id: 130, question: "12.6 ÷ 3 + 4.8 = ?", answer: "9", explanation: "12.6 ÷ 3 = 4.2 + 4.8 = 9.0" },
                { id: 131, question: "8.4 × 0.5 - 1.2 = ?", answer: "3", explanation: "8.4 × 0.5 = 4.2 - 1.2 = 3.0" },
                { id: 132, question: "(9.6 - 3.2) × 1.5 = ?", answer: "9.6", explanation: "9.6 - 3.2 = 6.4 × 1.5 = 9.6" },
                { id: 133, question: "15.8 ÷ 2 + 3.1 = ?", answer: "11", explanation: "15.8 ÷ 2 = 7.9 + 3.1 = 11.0" },
                { id: 134, question: "6.25 × 4 - 5 = ?", answer: "20", explanation: "6.25 × 4 = 25 - 5 = 20" },
                { id: 135, question: "18.9 ÷ 3 × 2 = ?", answer: "12.6", explanation: "18.9 ÷ 3 = 6.3 × 2 = 12.6" },
                { id: 136, question: "4.8 + 3.2 × 1.5 = ?", answer: "9.6", explanation: "3.2 × 1.5 = 4.8 + 4.8 = 9.6" },
                { id: 137, question: "(7.5 - 2.5) ÷ 2 = ?", answer: "2.5", explanation: "7.5 - 2.5 = 5 ÷ 2 = 2.5" },
                { id: 138, question: "12.4 × 0.5 + 3.8 = ?", answer: "10", explanation: "12.4 × 0.5 = 6.2 + 3.8 = 10.0" },
                { id: 139, question: "25.6 ÷ 4 - 2.4 = ?", answer: "4", explanation: "25.6 ÷ 4 = 6.4 - 2.4 = 4.0" },
                { id: 140, question: "8.8 + 4.4 ÷ 2 = ?", answer: "11", explanation: "4.4 ÷ 2 = 2.2 + 8.8 = 11.0" },
                { id: 141, question: "15.75 ÷ 3 + 2.25 = ?", answer: "7.5", explanation: "15.75 ÷ 3 = 5.25 + 2.25 = 7.5" },
                { id: 142, question: "9.6 × 1.5 - 4.4 = ?", answer: "10", explanation: "9.6 × 1.5 = 14.4 - 4.4 = 10.0" },
                { id: 143, question: "(12.8 + 3.2) ÷ 4 = ?", answer: "4", explanation: "12.8 + 3.2 = 16 ÷ 4 = 4" },
                { id: 144, question: "7.2 × 2.5 + 3 = ?", answer: "21", explanation: "7.2 × 2.5 = 18 + 3 = 21" },
                { id: 145, question: "28.8 ÷ 6 - 1.8 = ?", answer: "3", explanation: "28.8 ÷ 6 = 4.8 - 1.8 = 3.0" },
                { id: 146, question: "6.25 + 3.75 × 2 = ?", answer: "13.75", explanation: "3.75 × 2 = 7.5 + 6.25 = 13.75" },
                { id: 147, question: "(15.4 - 3.4) ÷ 3 = ?", answer: "4", explanation: "15.4 - 3.4 = 12 ÷ 3 = 4" },
                { id: 148, question: "8.8 ÷ 2.2 + 6 = ?", answer: "10", explanation: "8.8 ÷ 2.2 = 4 + 6 = 10" },
                { id: 149, question: "12.5 × 0.8 - 2 = ?", answer: "8", explanation: "12.5 × 0.8 = 10 - 2 = 8" },
                { id: 150, question: "36.9 ÷ 3 + 4.7 = ?", answer: "17", explanation: "36.9 ÷ 3 = 12.3 + 4.7 = 17.0" }
            ]
        }
    ];

    // Reset jawaban ketika kategori berubah
    useEffect(() => {
        setAnswers({});
        setShowResults(false);
        setAnimationStates({});
    }, [currentCategory]);

    const handleAnswerChange = (id, value) => {
        setAnswers(prev => ({
            ...prev,
            [id]: value
        }));
    };

    const checkAnswers = () => {
        setShowResults(true);
        // Set animasi untuk semua soal yang dijawab
        const newAnimations = {};
        currentProblems.forEach(problem => {
            if (answers[problem.id]?.trim()) {
                newAnimations[problem.id] = answers[problem.id].trim() === problem.answer ? 'correct' : 'incorrect';
            }
        });
        setAnimationStates(newAnimations);

        // Reset animasi setelah 1.5 detik
        setTimeout(() => {
            setAnimationStates({});
        }, 1500);
    };

    const resetAnswers = () => {
        setAnswers({});
        setShowResults(false);
        setAnimationStates({});
    };

    const nextCategory = () => {
        if (currentCategory < soalKategori.length - 1) {
            setCurrentCategory(prev => prev + 1);
        }
    };

    const prevCategory = () => {
        if (currentCategory > 0) {
            setCurrentCategory(prev => prev - 1);
        }
    };

    const currentProblems = soalKategori[currentCategory].problems;
    const allProblems = soalKategori.flatMap(kategori => kategori.problems);
    const isLastCategory = currentCategory === soalKategori.length - 1;

    const calculateCategoryScore = () => {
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

    // Progress: X/6 → berdasarkan kategori yang sudah dikerjakan
    const completedCategories = soalKategori.slice(0, currentCategory).filter(cat => {
        const catProblems = cat.problems;
        return catProblems.every(p => answers[p.id]?.trim());
    }).length;

    const progressText = `${completedCategories + (showResults ? 1 : 0)}/${soalKategori.length}`;

    return (
        <div className="min-h-screen bg-gradient-to-br from--900 to--900 text-white p-4">
            <div className="max-w-6xl mx-auto">
                {/* Header */}
                <header className="text-center mb-8">
                    <button
                        onClick={onBack}
                        className="absolute left-4 top-4 bg-blue-700 hover:bg-blue-600 text-white py-2 px-4 rounded-full transition-all border-2 border-yellow-400"
                    >
                        ← Kembali
                    </button>
                    <h1 className="text-4xl font-bold text-yellow-400 mb-2">
                        BANK SOAL BILANGAN DESIMAL
                    </h1>
                    <p className="text-lg text-white-400">
                        Total 150 Soal - 6 Kategori
                    </p>
                </header>

                {/* Category Navigation */}
                <div className="flex flex-wrap gap-2 justify-center mb-6">
                    {soalKategori.map((kategori, index) => (
                        <button
                            key={index}
                            onClick={() => setCurrentCategory(index)}
                            className={`py-2 px-4 rounded-full font-bold transition-all ${
                                currentCategory === index 
                                    ? 'bg-yellow-400 text-blue-900' 
                                    : 'bg-blue-700 text-white hover:bg-blue-600'
                            }`}
                        >
                            {kategori.title.split(' ')[0]}
                        </button>
                    ))}
                </div>

                {/* Current Category Info */}
                <div className="bg-blue-800 bg-opacity-50 rounded-2xl p-6 mb-6 text-center border-2 border-yellow-400">
                    <h2 className="text-2xl font-bold text-yellow-300 mb-2">
                        {soalKategori[currentCategory].title}
                    </h2>
                    <p className="text-blue-200 mb-2">
                        {soalKategori[currentCategory].subtitle}
                    </p>
                    <p className="text-green-300 font-semibold">
                        {currentProblems.length} Soal • Progress: {progressText}
                    </p>
                </div>

                {/* Problems Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
                    {currentProblems.map((problem) => (
                        <div key={problem.id} className="bg-blue-700 rounded-2xl p-4 border-2 border-blue-500">
                            <div className="flex justify-between items-start mb-3">
                                <span className="bg-blue-600 text-white py-1 px-3 rounded-full text-sm">
                                    Soal #{problem.id}
                                </span>
                                <span className="bg-green-500 text-white py-1 px-2 rounded text-sm">
                                    +1
                                </span>
                            </div>

                            <div className="text-lg font-semibold mb-4 min-h-[60px]">
                                {problem.question}
                            </div>

                            <div className="space-y-3">
                                <input
                                    type="text"
                                    className={`w-full p-3 rounded-xl bg-blue-800 border-2 ${
                                        showResults && animationStates[problem.id] === 'correct' 
                                            ? 'answer-correct' 
                                            : showResults && animationStates[problem.id] === 'incorrect' 
                                                ? 'answer-incorrect' 
                                                : 'border-blue-600'
                                    } text-white placeholder-blue-300 focus:outline-none focus:border-yellow-400`}
                                    placeholder="Ketik jawaban..."
                                    value={answers[problem.id] || ''}
                                    onChange={(e) => handleAnswerChange(problem.id, e.target.value)}
                                    disabled={showResults}
                                />

                                {showResults && (
                                    <div className={`p-3 rounded-xl ${
                                        answers[problem.id]?.trim() === problem.answer 
                                            ? 'bg-green-900 border-green-600 answer-correct' 
                                            : 'bg-red-900 border-red-600 answer-incorrect'
                                    } border-2`}>
                                        <div className="flex items-center gap-2 mb-2">
                                            <span className={`text-lg ${
                                                answers[problem.id]?.trim() === problem.answer 
                                                    ? 'text-green-400' 
                                                    : 'text-red-400'
                                            }`}>
                                                {answers[problem.id]?.trim() === problem.answer ? '✓' : '✗'}
                                            </span>
                                            <span className={`font-bold ${
                                                answers[problem.id]?.trim() === problem.answer 
                                                    ? 'text-green-400' 
                                                    : 'text-red-400'
                                            }`}>
                                                {answers[problem.id]?.trim() === problem.answer 
                                                    ? 'Benar!' 
                                                    : `Jawaban: ${problem.answer}`}
                                            </span>
                                        </div>
                                        <div className="text-blue-200 text-sm">
                                            {problem.explanation}
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Navigation & Actions */}
                <div className="bg-blue-800 bg-opacity-50 rounded-2xl p-6 border-2 border-yellow-400">
                    <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                        <button
                            onClick={prevCategory}
                            disabled={currentCategory === 0}
                            className={`py-3 px-6 rounded-xl font-bold transition-all ${
                                currentCategory === 0 
                                    ? 'bg-gray-600 cursor-not-allowed' 
                                    : 'bg-blue-600 hover:bg-blue-500'
                            } text-white border-2 border-blue-500`}
                        >
                            ← Kategori Sebelumnya
                        </button>

                        <div className="flex flex-col items-center gap-3">
                            {!showResults ? (
                                <button
                                    onClick={checkAnswers}
                                    disabled={!allCurrentAnswered}
                                    className={`py-3 px-8 rounded-xl font-bold text-lg transition-all ${
                                        allCurrentAnswered 
                                            ? 'bg-yellow-400 hover:bg-yellow-300 text-blue-900 check-button-animation' 
                                            : 'bg-gray-600 cursor-not-allowed text-gray-300'
                                    } border-2 border-yellow-500`}
                                >
                                    ✅ Periksa Jawaban
                                </button>
                            ) : (
                                <div className="flex flex-col sm:flex-row items-center gap-4">
                                    <div className="bg-green-600 text-white py-2 px-6 rounded-full font-bold">
                                        Skor: {calculateCategoryScore()}/{currentProblems.length}
                                    </div>
                                    {!isLastCategory ? (
                                        <button 
                                            onClick={nextCategory}
                                            className="py-3 px-6 bg-green-500 hover:bg-green-400 text-white font-bold rounded-xl transition-all border-2 border-green-400"
                                        >
                                            Lanjut Kategori →
                                        </button>
                                    ) : (
                                        <button 
                                            onClick={resetAnswers}
                                            className="py-3 px-6 bg-purple-500 hover:bg-purple-400 text-white font-bold rounded-xl transition-all border-2 border-purple-400"
                                        >
                                            🔄 Mulai Ulang
                                        </button>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Total Score Display */}
                    {showResults && isLastCategory && (
                        <div className="text-center mt-6 p-4 bg-gradient-to-r from-green-600 to-blue-600 rounded-2xl border-2 border-yellow-400">
                            <h3 className="text-2xl font-bold text-white mb-2">
                                🎉 SELAMAT! 🎉
                            </h3>
                            <p className="text-lg text-yellow-300">
                                Skor Total Akhir: {calculateTotalScore()}/{allProblems.length}
                            </p>
                            <p className="text-blue-200 mt-2">
                                {calculateTotalScore() >= allProblems.length * 0.8 
                                    ? "Luar biasa! Kamu menguasai bilangan desimal!" 
                                    : calculateTotalScore() >= allProblems.length * 0.6 
                                    ? "Bagus! Tingkatkan lagi pemahamanmu!"
                                    : "Jangan menyerah! Terus berlatih!"}
                            </p>
                        </div>
                    )}
                </div>

                {/* Footer */}
                <footer className="text-center mt-8 text-blue-300">
                    <p>💫 Total 150 Soal Bilangan Desimal • Selamat Belajar! 💫</p>
                </footer>
            </div>
        </div>
    );
};

export default SoalBilanganDesimal;