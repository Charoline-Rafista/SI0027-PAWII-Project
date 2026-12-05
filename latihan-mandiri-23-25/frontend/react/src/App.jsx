
// Mini Project - Pertemuan 23-24-25: Konsumsi API sungguhan (Axios) & Autentikasi JWT
// Component tree (sudah lengkap dari Pertemuan 17-22): App (state) -> PageHeader, LoginForm|MahasiswaForm, SearchBar, MahasiswaList -> MahasiswaCard
// Routing ("/" & "/tentang") sudah lengkap.
// TODO 3: lengkapi pengambilan data (GET) dan pengiriman data (POST) di bawah ini.
// Tambahan: melengkapi fitur Edit dan Hapus Mahasiswa (Bagian A).

import { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";
import "./App.css";
import api from "./api/axiosInstance";
import PageHeader from "./components/PageHeader";
import SearchBar from "./components/SearchBar";
import MahasiswaForm from "./components/MahasiswaForm";
import MahasiswaList from "./components/MahasiswaList";
import LoginForm from "./components/LoginForm";
import Tentang from "./components/Tentang";
import ProdiPage from "./components/ProdiPage";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

function DaftarMahasiswaPage() {
  const [mahasiswa, setMahasiswa] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [keyword, setKeyword] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem("token"));

  // Tambahan: menyimpan mahasiswa yang sedang diedit
  const [mahasiswaEdit, setMahasiswaEdit] = useState(null);

  // Tambahan: menyimpan pesan error saat proses tambah, edit, atau hapus
  const [mutationError, setMutationError] = useState("");

  useEffect(() => {
    // TODO: panggil api.get('/mahasiswa')
    api.get('/mahasiswa', { params: { limit: 100 } })
    // TODO: .then((res) => setMahasiswa(res.data.data))
      .then((res) => setMahasiswa(res.data.data))
    // TODO: .catch(() => setError('Gagal memuat data mahasiswa'))
      .catch(() => setError('Gagal memuat data mahasiswa'))
    // TODO: .finally(() => setLoading(false))
      .finally(() => setLoading(false));
  }, []);

  async function handleTambah(mahasiswaBaru) {
    // TODO: bungkus dengan try/catch
    try {
      // TODO: const res = await api.post('/mahasiswa', mahasiswaBaru)
      const res = await api.post('/mahasiswa', mahasiswaBaru);
      // TODO: setMahasiswa((prev) => [...prev, res.data])
      setMahasiswa((prev) => [...prev, res.data]);

      return true;
      // TODO: pada catch, tampilkan alert('Gagal menambah data (pastikan Anda sudah login)')
    } catch (err) {
      handleRequestError(err);
      return false;
    }
  }

  // Tambahan: menangani error dari server
  function handleRequestError(err) {
    if (err.response?.status === 401) {
      localStorage.removeItem("token");
      setIsLoggedIn(false);
      setMahasiswaEdit(null);
      setMutationError("Sesi login telah berakhir. Silakan login kembali.");
    } else {
      setMutationError(
        err.response?.data?.message ||
        "Terjadi kesalahan saat memproses data."
      );
    }
  }

  // Tambahan: memilih mahasiswa yang akan diedit
  function handlePilihEdit(id) {
    const dataMahasiswa = mahasiswa.find((m) => m._id === id);

    if (dataMahasiswa) {
      setMutationError("");
      setMahasiswaEdit(dataMahasiswa);
    }
  }

  // Tambahan: menyimpan perubahan data mahasiswa
  async function handleEdit(dataBaru) {
    if (!mahasiswaEdit) return false;

    setMutationError("");

    try {
      const res = await api.put(
        `/mahasiswa/${mahasiswaEdit._id}`,
        dataBaru
      );

      // Memperbarui data mahasiswa tanpa reload halaman
      setMahasiswa((prev) =>
        prev.map((m) =>
          m._id === mahasiswaEdit._id ? res.data : m
        )
      );

      // Mengembalikan form ke mode Tambah
      setMahasiswaEdit(null);

      return true;
    } catch (err) {
      handleRequestError(err);
      return false;
    }
  }

  // Tambahan: membatalkan proses edit
  function handleBatalEdit() {
    setMahasiswaEdit(null);
    setMutationError("");
  }

  // Tambahan: menghapus data mahasiswa
  async function handleHapus(id, nama) {
    const konfirmasi = window.confirm(
      `Apakah Anda yakin ingin menghapus mahasiswa ${nama}?`
    );

    // Jika pengguna membatalkan konfirmasi, tidak ada request yang dikirim
    if (!konfirmasi) return;

    setMutationError("");

    try {
      await api.delete(`/mahasiswa/${id}`);

      // Menghapus data dari daftar tanpa reload halaman
      setMahasiswa((prev) =>
        prev.filter((m) => m._id !== id)
      );

      // Jika mahasiswa yang dihapus sedang diedit, reset form
      if (mahasiswaEdit?._id === id) {
        setMahasiswaEdit(null);
      }
    } catch (err) {
      handleRequestError(err);
    }
  }

  function handleLogout() {
    localStorage.removeItem("token");
    setIsLoggedIn(false);

    // Tambahan: membersihkan status edit dan pesan error
    setMahasiswaEdit(null);
    setMutationError("");
  }

  const mahasiswaTersaring = mahasiswa.filter((m) =>
    m.nama.toLowerCase().includes(keyword.toLowerCase())
  );

  return (
    <>
      {isLoggedIn ? (
        <>
          <MahasiswaForm
            onTambah={handleTambah}
            onEdit={handleEdit}
            mahasiswaEdit={mahasiswaEdit}
            onBatal={handleBatalEdit}
          />

          <button className="logout-button" onClick={handleLogout}>
            Logout
          </button>
        </>
      ) : (
        <LoginForm
          onLoginBerhasil={() => {
            setIsLoggedIn(true);
            setMutationError("");
          }}
        />
      )}

      {/* Tambahan: menampilkan pesan error dari server */}
      {mutationError && (
        <p className="error-message">{mutationError}</p>
      )}

      <SearchBar keyword={keyword} onSearch={setKeyword} />

      {loading && <p>Memuat...</p>}
      {error && <p className="error">{error}</p>}

      {!loading && !error && (
        <MahasiswaList
          mahasiswa={mahasiswaTersaring}
          isLoggedIn={isLoggedIn}
          onEdit={handlePilihEdit}
          onHapus={handleHapus}
        />
      )}

      <footer className="env-footer">Terhubung ke: {API_BASE_URL}</footer>
    </>
  );
}

function App() {
  return (
    <div className="app">
      <PageHeader judul="Daftar Mahasiswa" />
      <Routes>
        <Route path="/" element={<DaftarMahasiswaPage />} />
        <Route path="/tentang" element={<Tentang />} />
        <Route path="/prodi" element={<ProdiPage />} />
      </Routes>
    </div>
  );
}

export default App;
