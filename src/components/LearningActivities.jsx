import React from "react";

export default function LearningActivities({ onBackToMenu, onSelectActivity }) {
  const activities = [
    {
      id: 1,
      title: "Kegiatan Belajar 1",
      subtitle: "Penjumlahan & Pengurangan",
      description: "Belajar operasi dasar bilangan desimal dengan penjumlahan dan pengurangan",
      icon: "➕➖",
      color: "#6d28d9", // ungu
      category: "penjumlahan-pengurangan"
    },
    {
      id: 2,
      title: "Kegiatan Belajar 2", 
      subtitle: "Perkalian & Pembagian",
      description: "Menguasai operasi lanjutan perkalian dan pembagian bilangan desimal",
      icon: "✖️➗",
      color: "#10b981", // hijau
      category: "perkalian-pembagian"
    },
    {
      id: 3,
      title: "Kegiatan Belajar 3",
      subtitle: "Soal Cerita Matematika",
      description: "Aplikasi bilangan desimal dalam konteks cerita kehidupan sehari-hari",
      icon: "📚",
      color: "#f59e0b", // oranye
      category: "soal-cerita"
    }
  ];

  const handleActivityClick = (activityId, category) => {
    onSelectActivity(activityId, category);
  };

  return (
    <div className="relative w-full min-h-screen flex items-center justify-center overflow-y-auto py-8"
         style={{
           background: 'url("/assets/images/Start.png") no-repeat center center fixed',
           backgroundSize: 'cover',
           margin: 0,
           padding: 0
         }}>

      {/* Tombol Kembali */}
      <button
        onClick={onBackToMenu}
        style={{
          position: 'absolute',
          top: '24px',
          left: '24px',
          zIndex: 20,
          width: '48px',
          height: '48px',
          backgroundColor: '#1e3a8a', // biru tua
          color: 'white',
          borderRadius: '9999px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          border: '2px solid #FFD700',
          boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
          cursor: 'pointer'
        }}
        aria-label="Kembali ke Menu"
      >
        <svg width="20" height="20" fill="white" viewBox="0 0 24 24">
          <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/>
        </svg>
      </button>

      {/* Konten utama */}
      <div style={{
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '32px',
        zIndex: 10,
        textAlign: 'center',
        width: '100%',
        maxWidth: '1200px',
        padding: '24px'
      }}>

        {/* Header */}
        <div style={{ marginBottom: '24px' }}>
          <h1 style={{
            fontSize: '32px',
            fontWeight: 'bold',
            color: 'white',
            marginBottom: '8px',
            textShadow: '0 0 4px rgba(0,0,0,0.5)'
          }}>
            Pilih Kegiatan Belajar
          </h1>
          <p style={{
            fontSize: '18px',
            color: '#FFD700',
            textShadow: '0 0 4px rgba(0,0,0,0.5)'
          }}>
            Pilih kegiatan belajar tentang bilangan desimal
          </p>
        </div>

        {/* Grid Kegiatan Belajar */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '24px',
          width: '100%'
        }}>
          {activities.map((activity) => (
            <div
              key={activity.id}
              onClick={() => handleActivityClick(activity.id, activity.category)}
              style={{
                backgroundColor: '#1e3a8a', // biru tua solid
                borderRadius: '24px',
                padding: '24px',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                border: '4px solid #FFD700',
                boxShadow: '0 8px 24px rgba(0,0,0,0.3)',
                display: 'flex',
                flexDirection: 'column',
                height: '100%'
              }}
            >
              {/* Icon/Number Badge */}
              <div style={{
                width: '64px',
                height: '64px',
                backgroundColor: activity.color,
                borderRadius: '16px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 16px',
                boxShadow: '0 4px 12px rgba(0,0,0,0.3)'
              }}>
                <span style={{
                  color: 'white',
                  fontSize: '24px',
                  fontWeight: 'bold'
                }}>
                  {activity.icon}
                </span>
              </div>

              {/* Content */}
              <div style={{ flex: 1 }}>
                <h3 style={{
                  fontSize: '20px',
                  fontWeight: 'bold',
                  color: 'white',
                  marginBottom: '8px'
                }}>
                  {activity.title}
                </h3>
                <p style={{
                  fontSize: '16px',
                  fontWeight: 'bold',
                  color: '#FFD700',
                  marginBottom: '12px'
                }}>
                  {activity.subtitle}
                </p>
                <p style={{
                  fontSize: '14px',
                  color: 'white',
                  lineHeight: 1.5,
                  marginBottom: '16px'
                }}>
                  {activity.description}
                </p>
              </div>

              {/* Action Button */}
              <button
                style={{
                  width: '100%',
                  padding: '12px 24px',
                  backgroundColor: '#FFD700',
                  color: '#000',
                  fontWeight: 'bold',
                  borderRadius: '12px',
                  border: 'none',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease'
                }}
                onClick={(e) => {
                  e.stopPropagation();
                  handleActivityClick(activity.id, activity.category);
                }}
              >
                Mulai Belajar →
              </button>
            </div>
          ))}
        </div>

        {/* Tombol Kembali ke Menu */}
        <button
          onClick={onBackToMenu}
          style={{
            marginTop: '32px',
            padding: '12px 24px',
            backgroundColor: '#007BFF',
            color: 'white',
            fontWeight: 'bold',
            borderRadius: '24px',
            border: '2px solid #FFD700',
            boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
            cursor: 'pointer',
            transition: 'all 0.2s ease'
          }}
        >
          Kembali ke Menu Utama
        </button>
      </div>
    </div>
  );
}