import { useState, useEffect } from 'react';

export default function Beranda({ pindahMenu }) {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  if (loading) return <p style={{ textAlign: 'center', padding: '20px', fontWeight: 'bold' }}>Memuat...</p>;

  return (
    <div>
      <h2>Selamat Datang di Portal Akademik</h2>
      <p style={{ color: '#475569', marginBottom: '20px', lineHeight: '1.6' }}>
        Akses informasi dosen, berita kampus terkini, peluang karir, pedoman skripsi, status yudisium, hingga pendaftaran sidang secara online.
      </p>
      <ul style={{ cursor: 'pointer' }}>
        <li onClick={() => pindahMenu('dosen')}><strong>Direktori Dosen</strong> — Lihat daftar dosen dan NIDN</li>
        <li onClick={() => pindahMenu('berita')}><strong>Berita Kampus</strong> — Pengumuman akademik terbaru</li>
        <li onClick={() => pindahMenu('karir')}><strong>Info Karir</strong> — Cari lowongan kerja & magang</li>
        <li onClick={() => pindahMenu('daftar')}><strong>Pendaftaran Online</strong> — Daftar Proposal, Sidang Akhir & Sidang Tutup</li>
      </ul>
    </div>
  );
}
