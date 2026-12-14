const express = require('express');
const cors = require('cors');
const app = express();
const port = 5000;

app.use(cors());
app.use(express.json());

const dataDosen = [
  { id: 1, nama: 'Dr. Budi Santoso, M.Kom', nidn: '00112233', bidang: 'Rekayasa Perangkat Lunak' },
  { id: 2, nama: 'Siti Aminah, S.T., M.T', nidn: '00445566', bidang: 'Sistem Informasi & Basis Data' },
  { id: 3, nama: 'Hendrikus Kambuaya, S.Kom., M.Cs', nidn: '00778899', bidang: 'Jaringan Komputer & Keamanan Siber' },
  { id: 4, nama: 'Maria Magdalena, S.Si., M.Kom', nidn: '00991122', bidang: 'Kecerdasan Buatan & Data Science' }
];

const dataBerita = [
  { id: 1, judul: 'Jadwal Pendaftaran Yudisium Semester Ganjil', tanggal: '14 Desember 2026', isi: 'Pendaftaran yudisium resmi dibuka bagi mahasiswa yang telah menyelesaikan sidang tutup dan revisi.' },
  { id: 2, judul: 'Seminar Nasional Teknologi Informasi', tanggal: '20 Desember 2026', isi: 'Wajib diikuti oleh seluruh mahasiswa tingkat akhir sebagai syarat kelulusan.' },
  { id: 3, judul: 'Perpanjangan Pengajuan Judul Proposal', tanggal: '28 Desember 2026', isi: 'Mahasiswa semester 7 diberikan kesempatan tambahan untuk mengajukan judul proposal melalui menu Daftar.' }
];

const dataKarir = [
  { id: 1, posisi: 'Frontend Developer (React)', perusahaan: 'PT Teknologi Nusantara', lokasi: 'Jakarta' },
  { id: 2, posisi: 'Backend Engineer (Node.js)', perusahaan: 'CV Digital Kreatif', lokasi: 'Bandung' },
  { id: 3, posisi: 'UI/UX Designer', perusahaan: 'PT Inovasi Papua Digital', lokasi: 'Sorong' },
  { id: 4, posisi: 'IT Support & Network Admin', perusahaan: 'PT Pelabuhan Samudera', lokasi: 'Sorong' }
];

const dataPedoman = [
  { id: 1, judul: 'Pedoman Penulisan Proposal & Skripsi', tahun: '2026', keterangan: 'Panduan format penulisan, sitasi, dan tata letak bab 1 sampai 5.' },
  { id: 2, judul: 'Tata Tertib Sidang Akhir & Sidang Tutup', tahun: '2026', keterangan: 'Syarat berkas, alur pendaftaran, dan ketentuan presentasi sidang.' },
  { id: 3, judul: 'Panduan Pengajuan Yudisium & Bebas Pustaka', tahun: '2026', keterangan: 'Checklist kelengkapan administrasi sebelum mengikuti yudisium.' }
];

const dataYudisium = [
  { id: 1, nim: '2022001', nama: 'Andi Wijaya', status: 'Lulus' },
  { id: 2, nim: '2022002', nama: 'Rina Marlina', status: 'Lulus' },
  { id: 3, nim: '2022003', nama: 'Adinda Putri', status: 'Lulus' },
  { id: 4, nim: '2022004', nama: 'Yohanes Wayoi', status: 'Lulus' }
];

const pendaftaranProposal = [];
const pendaftaranSidangAkhir = [];
const pendaftaranSidangTutup = [];

app.get('/api/dosen', (req, res) => res.json(dataDosen));
app.get('/api/berita', (req, res) => res.json(dataBerita));
app.get('/api/karir', (req, res) => res.json(dataKarir));
app.get('/api/pedoman', (req, res) => res.json(dataPedoman));
app.get('/api/yudisium', (req, res) => res.json(dataYudisium));

app.post('/api/pendaftaran/proposal', (req, res) => {
  pendaftaranProposal.push(req.body);
  res.status(201).json({ message: 'Pendaftaran Proposal berhasil dikirim!', data: req.body });
});

app.post('/api/pendaftaran/sidang-akhir', (req, res) => {
  pendaftaranSidangAkhir.push(req.body);
  res.status(201).json({ message: 'Pendaftaran Sidang Akhir berhasil dikirim!', data: req.body });
});

app.post('/api/pendaftaran/sidang-tutup', (req, res) => {
  pendaftaranSidangTutup.push(req.body);
  res.status(201).json({ message: 'Pendaftaran Sidang Tutup berhasil dikirim!', data: req.body });
});

app.listen(port, () => {
  console.log(`Server Backend berjalan di http://localhost:${port}`);
});
