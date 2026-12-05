
import { useEffect, useState } from "react";
import api from "../api/axiosInstance";
import ProdiForm from "./ProdiForm";
import ProdiList from "./ProdiList";

function ProdiPage() {
  const [prodi, setProdi] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(
    !!localStorage.getItem("token")
  );
  const [prodiEdit, setProdiEdit] = useState(null);
  const [mutationError, setMutationError] = useState("");

  // Mengambil seluruh data Prodi dari backend
  useEffect(() => {
    api.get("/prodi")
      .then((res) => setProdi(res.data))
      .catch(() => setError("Gagal memuat data program studi."))
      .finally(() => setLoading(false));
  }, []);

  // Menangani error dari server
  function handleRequestError(err) {
    if (err.response?.status === 401) {
      localStorage.removeItem("token");
      setIsLoggedIn(false);
      setProdiEdit(null);
      setMutationError("Sesi login telah berakhir. Silakan login kembali.");
    } else {
      setMutationError(
        err.response?.data?.message ||
        "Terjadi kesalahan saat memproses data."
      );
    }
  }

  // Menambahkan Prodi
  async function handleTambah(dataBaru) {
    setMutationError("");

    try {
      const res = await api.post("/prodi", dataBaru);
      setProdi((prev) => [...prev, res.data]);
      return true;
    } catch (err) {
      handleRequestError(err);
      return false;
    }
  }

  // Memilih Prodi untuk diedit
  function handlePilihEdit(id) {
    const data = prodi.find((item) => item._id === id);

    if (data) {
      setMutationError("");
      setProdiEdit(data);
    }
  }

  // Menyimpan perubahan Prodi
  async function handleEdit(dataBaru) {
    if (!prodiEdit) return false;

    setMutationError("");

    try {
      const res = await api.put(`/prodi/${prodiEdit._id}`, dataBaru);

      setProdi((prev) =>
        prev.map((item) =>
          item._id === prodiEdit._id ? res.data : item
        )
      );

      setProdiEdit(null);
      return true;
    } catch (err) {
      handleRequestError(err);
      return false;
    }
  }

  // Membatalkan edit
  function handleBatalEdit() {
    setProdiEdit(null);
    setMutationError("");
  }

  // Menghapus Prodi
  async function handleHapus(id, nama) {
    const konfirmasi = window.confirm(
      `Apakah Anda yakin ingin menghapus program studi ${nama}?`
    );

    if (!konfirmasi) return;

    setMutationError("");

    try {
      await api.delete(`/prodi/${id}`);

      setProdi((prev) =>
        prev.filter((item) => item._id !== id)
      );

      if (prodiEdit?._id === id) {
        setProdiEdit(null);
      }
    } catch (err) {
      handleRequestError(err);
    }
  }

  return (
    <div className="prodi-page">
      {isLoggedIn && (
        <>
          <ProdiForm
            onTambah={handleTambah}
            onEdit={handleEdit}
            prodiEdit={prodiEdit}
            onBatal={handleBatalEdit}
          />

          <button
            className="prodi-logout"
            onClick={() => {
              localStorage.removeItem("token");
              setIsLoggedIn(false);
              setProdiEdit(null);
              setMutationError("");
            }}
          >
            Logout
          </button>
        </>
      )}

      {mutationError && (
        <p className="prodi-error">{mutationError}</p>
      )}

      {loading && (
        <p className="prodi-loading">Memuat data program studi...</p>
      )}

      {error && (
        <p className="prodi-error">{error}</p>
      )}

      {!loading && !error && (
        <ProdiList
          prodi={prodi}
          isLoggedIn={isLoggedIn}
          onEdit={handlePilihEdit}
          onHapus={handleHapus}
        />
      )}
    </div>
  );
}

export default ProdiPage;
