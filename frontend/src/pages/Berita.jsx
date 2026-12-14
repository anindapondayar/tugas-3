import { useState, useEffect } from 'react';

const dataCadangan = [
  { id: 1, judul: 'Jadwal Pendaftaran Yudisium Semester Ganjil', tanggal: '14 Desember 2026', isi: 'Pendaftaran yudisium resmi dibuka bagi mahasiswa yang telah menyelesaikan sidang tutup.' },
  { id: 2, judul: 'Seminar Nasional Teknologi Informasi', tanggal: '20 Desember 2026', isi: 'Wajib diikuti oleh seluruh mahasiswa tingkat akhir sebagai syarat kelulusan.' }
];

export default function Berita() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const jeda = new Promise((resolve) => setTimeout(resolve, 1000));
    const ambilData = fetch('http://localhost:5000/api/berita')
      .then((res) => res.json())
      .catch(() => dataCadangan);

    Promise.all([ambilData, jeda]).then(([hasil]) => {
      setData(hasil && hasil.length > 0 ? hasil : dataCadangan);
      setLoading(false);
    });
  }, []);

  if (loading) return <p style={{ textAlign: 'center', padding: '20px', fontWeight: 'bold' }}>Memuat...</p>;

  return (
    <div>
      <h2>Berita & Pengumuman</h2>
      <ul>
        {data.map((item) => (
          <li key={item.id}>
            <strong>{item.judul}</strong> <br />
            <small style={{ color: '#64748b' }}>{item.tanggal}</small>
            <p style={{ marginTop: '6px' }}>{item.isi}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
