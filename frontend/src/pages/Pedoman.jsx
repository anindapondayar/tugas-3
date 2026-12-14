import { useState, useEffect } from 'react';

const dataCadangan = [
  { id: 1, judul: 'Pedoman Penulisan Proposal & Skripsi', tahun: '2026', keterangan: 'Panduan format penulisan, sitasi, dan tata letak bab 1 sampai 5.' },
  { id: 2, judul: 'Tata Tertib Sidang Akhir & Sidang Tutup', tahun: '2026', keterangan: 'Syarat berkas, alur pendaftaran, dan ketentuan presentasi sidang.' }
];

export default function Pedoman() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const jeda = new Promise((resolve) => setTimeout(resolve, 1000));
    const ambilData = fetch('http://localhost:5000/api/pedoman')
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
      <h2>Pedoman Akademik</h2>
      <ul>
        {data.map((item) => (
          <li key={item.id}>
            <strong>{item.judul}</strong> (Tahun {item.tahun}) <br />
            <small>{item.keterangan}</small>
          </li>
        ))}
      </ul>
    </div>
  );
}
