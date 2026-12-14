import { useState, useEffect } from 'react';

const dataCadangan = [
  { id: 1, posisi: 'Frontend Developer (React)', perusahaan: 'PT Teknologi Nusantara', lokasi: 'Jakarta' },
  { id: 2, posisi: 'Backend Engineer (Node.js)', perusahaan: 'CV Digital Kreatif', lokasi: 'Bandung' },
  { id: 3, posisi: 'UI/UX Designer', perusahaan: 'PT Inovasi Papua Digital', lokasi: 'Sorong' }
];

export default function Karir() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cari, setCari] = useState('');

  useEffect(() => {
    const jeda = new Promise((resolve) => setTimeout(resolve, 1000));
    const ambilData = fetch('http://localhost:5000/api/karir')
      .then((res) => res.json())
      .catch(() => dataCadangan);

    Promise.all([ambilData, jeda]).then(([hasil]) => {
      setData(hasil && hasil.length > 0 ? hasil : dataCadangan);
      setLoading(false);
    });
  }, []);

  const hasilFilter = data.filter(
    (item) =>
      item.posisi.toLowerCase().includes(cari.toLowerCase()) ||
      item.perusahaan.toLowerCase().includes(cari.toLowerCase())
  );

  if (loading) return <p style={{ textAlign: 'center', padding: '20px', fontWeight: 'bold' }}>Memuat...</p>;

  return (
    <div>
      <h2>Info Karir & Lowongan Kerja</h2>
      <input
        type="text"
        placeholder="Cari posisi atau perusahaan..."
        value={cari}
        onChange={(e) => setCari(e.target.value)}
        style={{ padding: '10px', width: '100%', maxWidth: '350px', marginBottom: '16px' }}
      />
      <ul>
        {hasilFilter.map((item) => (
          <li key={item.id}>
            <strong>{item.posisi}</strong> <br />
            <small>{item.perusahaan} • Lokasi: {item.lokasi}</small>
          </li>
        ))}
      </ul>
    </div>
  );
}
