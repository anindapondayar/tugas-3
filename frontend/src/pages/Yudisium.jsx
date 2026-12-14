import { useState, useEffect } from 'react';

const dataCadangan = [
  { id: 1, nim: '2022001', nama: 'Andi Wijaya', status: 'Lulus' },
  { id: 2, nim: '2022002', nama: 'Rina Marlina', status: 'Lulus' },
  { id: 3, nim: '2022003', nama: 'Adinda Putri', status: 'Lulus' }
];

export default function Yudisium() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const jeda = new Promise((resolve) => setTimeout(resolve, 1000));
    const ambilData = fetch('http://localhost:5000/api/yudisium')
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
      <h2>Daftar Peserta Yudisium</h2>
      <ul>
        {data.map((item) => (
          <li key={item.id}>
            <strong>{item.nama}</strong> (NIM: {item.nim}) — Status: <strong style={{ color: 'green' }}>{item.status}</strong>
          </li>
        ))}
      </ul>
    </div>
  );
}
