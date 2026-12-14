import { useState, useEffect } from 'react';

const dataCadangan = [
  { id: 1, nama: 'Dr. Budi Santoso, M.Kom', nidn: '00112233', bidang: 'Rekayasa Perangkat Lunak' },
  { id: 2, nama: 'Siti Aminah, S.T., M.T', nidn: '00445566', bidang: 'Sistem Informasi & Basis Data' },
  { id: 3, nama: 'Hendrikus Kambuaya, S.Kom., M.Cs', nidn: '00778899', bidang: 'Jaringan Komputer & Keamanan Siber' }
];

export default function Dosen() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const jeda = new Promise((resolve) => setTimeout(resolve, 1000));
    const ambilData = fetch('http://localhost:5000/api/dosen')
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
      <h2>Daftar Dosen</h2>
      <ul>
        {data.map((item) => (
          <li key={item.id}>
            <strong>{item.nama}</strong> <br />
            <small>NIDN: {item.nidn} • Bidang: {item.bidang}</small>
          </li>
        ))}
      </ul>
    </div>
  );
}
