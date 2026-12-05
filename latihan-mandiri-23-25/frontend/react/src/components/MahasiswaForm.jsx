
import { useEffect, useState } from "react";

function MahasiswaForm({ onTambah, onEdit, mahasiswaEdit, onBatal }) {
  const [form, setForm] = useState({
    nama: "",
    nim: "",
  });

  const [error, setError] = useState("");

  // Menentukan apakah form sedang dalam mode Edit
  const isEditing = mahasiswaEdit !== null;

  // Mengisi form ketika mahasiswa dipilih untuk diedit
  useEffect(() => {
    if (mahasiswaEdit) {
      setForm({
        nama: mahasiswaEdit.nama,
        nim: mahasiswaEdit.nim,
      });
    } else {
      setForm({
        nama: "",
        nim: "",
      });
    }

    setError("");
  }, [mahasiswaEdit]);

  // Menangani perubahan input
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // Menangani pengiriman form
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.nama.trim()) {
      setError("Nama mahasiswa wajib diisi.");
      return;
    }

    if (!/^\d{7}$/.test(form.nim)) {
      setError("NIM harus terdiri dari 7 digit angka.");
      return;
    }

    setError("");

    let berhasil;

    if (isEditing) {
      berhasil = await onEdit({
        nama: form.nama.trim(),
        nim: form.nim,
      });
    } else {
      berhasil = await onTambah({
        nama: form.nama.trim(),
        nim: form.nim,
      });
    }

    // Form hanya dikosongkan jika proses berhasil
    if (berhasil) {
      setForm({
        nama: "",
        nim: "",
      });
      setError("");
    }
  };

  // Membatalkan proses edit
  const handleBatal = () => {
    setForm({
      nama: "",
      nim: "",
    });
    setError("");
    onBatal();
  };

  return (
    <div className="mahasiswa-form">
      <h2>{isEditing ? "Edit Mahasiswa" : "Tambah Mahasiswa"}</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="nama"
          placeholder="Nama Mahasiswa"
          value={form.nama}
          onChange={handleChange}
        />

        <input
          type="text"
          name="nim"
          placeholder="NIM (7 digit)"
          value={form.nim}
          onChange={handleChange}
        />

        {error && <p className="error-message">{error}</p>}

        <button type="submit">
          {isEditing ? "Simpan" : "Tambah"}
        </button>

        {isEditing && (
          <button type="button" onClick={handleBatal}>
            Batal
          </button>
        )}
      </form>
    </div>
  );
}

export default MahasiswaForm;
