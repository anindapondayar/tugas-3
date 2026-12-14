import { useState } from 'react';
import Beranda from './pages/Beranda';
import Dosen from './pages/Dosen';
import Berita from './pages/Berita';
import Karir from './pages/Karir';
import Pedoman from './pages/Pedoman';
import Yudisium from './pages/Yudisium';
import Pendaftaran from './pages/Pendaftaran';

function App() {
  const [menu, setMenu] = useState('beranda');
  const daftarMenu = [
    { id: 'beranda', label: 'Beranda' },
    { id: 'dosen', label: 'Dosen' },
    { id: 'berita', label: 'Berita' },
    { id: 'karir', label: 'Karir' },
    { id: 'pedoman', label: 'Pedoman' },
    { id: 'yudisium', label: 'Yudisium' },
    { id: 'daftar', label: 'Daftar' },
  ];

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Sistem Informasi Akademik</h1>
        <p>Portal Layanan Mahasiswa, Informasi Karir & Pendaftaran</p>
      </header>
      <nav className="app-nav">
        {daftarMenu.map((item) => (
          <button
            key={item.id}
            onClick={() => setMenu(item.id)}
            className={`nav-btn ${menu === item.id ? 'active' : ''}`}
          >
            {item.label}
          </button>
        ))}
      </nav>
      <main className="app-content">
        {menu === 'beranda' && <Beranda pindahMenu={setMenu} />}
        {menu === 'dosen' && <Dosen />}
        {menu === 'berita' && <Berita />}
        {menu === 'karir' && <Karir />}
        {menu === 'pedoman' && <Pedoman />}
        {menu === 'yudisium' && <Yudisium />}
        {menu === 'daftar' && <Pendaftaran />}
      </main>
    </div>
  );
}

export default App;
