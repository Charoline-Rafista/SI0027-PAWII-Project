
import { useEffect, useState } from "react";

function ProdiForm({ onTambah, onEdit, prodiEdit, onBatal }) {
  const [nama, setNama] = useState("");
  const [jenjang, setJenjang] = useState("S1");

  useEffect(() => {
    if (prodiEdit) {
      setNama(prodiEdit.nama);
      setJenjang(prodiEdit.jenjang);
    } else {
      setNama("");
      setJenjang("S1");
    }
  }, [prodiEdit]);

  async function handleSubmit(e) {
    e.preventDefault();

    if (!nama.trim()) {
      alert("Nama program studi wajib diisi.");
      return;
    }

    const data = {
      nama: nama.trim(),
      jenjang,
    };

    const berhasil = prodiEdit
      ? await onEdit(data)
      : await onTambah(data);

    if (berhasil) {
      setNama("");
      setJenjang("S1");
    }
  }

  return (
    <form className="prodi-form" onSubmit={handleSubmit}>
      <h3>{prodiEdit ? "Edit Program Studi" : "Tambah Program Studi"}</h3>

      <div className="field">
        <label>Nama Program Studi</label>
        <input
          type="text"
          value={nama}
          onChange={(e) => setNama(e.target.value)}
          placeholder="Masukkan nama program studi"
        />
      </div>

      <div className="field">
        <label>Jenjang</label>
        <select
          value={jenjang}
          onChange={(e) => setJenjang(e.target.value)}
        >
          <option value="D3">D3</option>
          <option value="S1">S1</option>
          <option value="S2">S2</option>
        </select>
      </div>

      <button type="submit">
        {prodiEdit ? "Simpan Perubahan" : "Tambah"}
      </button>

      {prodiEdit && (
        <button type="button" onClick={onBatal}>
          Batal
        </button>
      )}
    </form>
  );
}

export default ProdiForm;
