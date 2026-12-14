import { useState, useEffect } from 'react';

export default function Pendaftaran() {
  const [loading, setLoading] = useState(true);
  const [jenis, setJenis] = useState('proposal');
  const [nama, setNama] = useState('');
  const [nim, setNim] = useState('');
  const [judul, setJudul] = useState('');
  const [pesan, setPesan] = useState('');
  const [riwayat, setRiwayat] = useState([
    { nama: 'Andi Wijaya', nim: '2022001', jenis: 'proposal', judul: 'Sistem Informasi Akademik Berbasis Web' }
  ]);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setPesan('');

    try {
      const response = await fetch(`http://localhost:5000/api/pendaftaran/${jenis}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nama, nim, judul }),
      });

      const result = await response.json();

      if (response.ok) {
        setPesan(`Sukses: ${result.message}`);
        setRiwayat([{ nama, nim, jenis, judul }, ...riwayat]);
        setNama('');
        setNim('');
        setJudul('');
      } else {
        setPesan('Error: Gagal memproses pendaftaran.');
      }
    } catch {
      setPesan('Error: Tidak dapat terhubung ke server backend.');
    }
  };

  if (loading) return <p style={{ textAlign: 'center', padding: '20px', fontWeight: 'bold' }}>Memuat...</p>;

  return (
    <div>
      <h2>Form Pendaftaran</h2>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxWidth: '450px' }}>
        <label>
          Jenis Pendaftaran:
          <select value={jenis} onChange={(e) => setJenis(e.target.value)} style={{ width: '100%', padding: '8px', marginTop: '5px' }}>
            <option value="proposal">Pendaftaran Proposal</option>
            <option value="sidang-akhir">Pendaftaran Sidang Akhir</option>
            <option value="sidang-tutup">Pendaftaran Sidang Tutup</option>
          </select>
        </label>

        <input type="text" placeholder="Nama Lengkap" value={nama} onChange={(e) => setNama(e.target.value)} required style={{ padding: '10px' }} />
        <input type="text" placeholder="NIM" value={nim} onChange={(e) => setNim(e.target.value)} required style={{ padding: '10px' }} />
        <input type="text" placeholder="Judul Skripsi / Tugas Akhir" value={judul} onChange={(e) => setJudul(e.target.value)} required style={{ padding: '10px' }} />

        <button type="submit" style={{ padding: '12px', cursor: 'pointer' }}>Kirim Pendaftaran</button>
      </form>

      {pesan && (
        <p style={{ marginTop: '15px', fontWeight: 'bold', color: pesan.startsWith('Sukses') ? 'green' : 'red' }}>
          {pesan}
        </p>
      )}

      <h3 style={{ marginTop: '28px', marginBottom: '12px' }}>Data Pendaftar Terbaru</h3>
      <ul>
        {riwayat.map((item, idx) => (
          <li key={idx}>
            <strong>{item.nama}</strong> ({item.nim}) — <span style={{ textTransform: 'uppercase' }}>{item.jenis}</span> <br />
            <small>Judul: {item.judul}</small>
          </li>
        ))}
      </ul>
    </div>
  );
}
