import React, { useState } from "react";
import useSWR, { mutate } from "swr";
import axios from "axios";
import "./App.css";

const fetcher = (url) => axios.get(url).then((res) => res.data);

function App() {
  const { data, error, isLoading } = useSWR("http://localhost:8000", fetcher);
  const [editData, setEditData] = useState(null);
  const [addData, setAddData] = useState(null); // 🆕 state untuk tambah data

  if (isLoading) return <p style={{ textAlign: "center" }}>Loading data...</p>;
  if (error)
    return (
      <p style={{ textAlign: "center", color: "red" }}>Gagal memuat data</p>
    );

  const formatDate = (isoString) => {
    if (!isoString) return "-";
    const date = new Date(isoString);
    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const year = date.getFullYear();
    return `${day} - ${month} - ${year}`;
  };

  // 🧹 Konversi tanggal
  const isoToInputDate = (iso) => (iso ? iso.split("T")[0] : "");
  const inputDateToIso = (yyyyMmDd) =>
    yyyyMmDd ? `${yyyyMmDd}T00:00:00.000Z` : null;

  // 🗑️ Delete
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Yakin ingin menghapus data ini?");
    if (!confirmDelete) return;

    try {
      await axios.delete(`http://localhost:8000/${id}`);
      mutate("http://localhost:8000");
      alert("Data berhasil dihapus!");
    } catch (err) {
      console.error(err);
      alert("Gagal menghapus data!");
    }
  };

  // ✏️ Edit
  const handleEdit = (siswa) => {
    setEditData(siswa);
  };

  const handleUpdate = async () => {
    try {
      await axios.put(`http://localhost:8000/${editData.id}`, editData);
      mutate("http://localhost:8000");
      setEditData(null);
      alert("Data berhasil diperbarui!");
    } catch (err) {
      console.error(err);
      alert("Gagal memperbarui data!");
    }
  };

  // ➕ Tambah data
  const handleAddClick = () => {
    setAddData({
      kode: "",
      nama: "",
      alamat: "",
      tanggal: "",
      jurusan: "",
    });
  };

  const handleAddSave = async () => {
    try {
      await axios.post("http://localhost:8000", addData);
      mutate("http://localhost:8000");
      setAddData(null);
      alert("Data berhasil ditambahkan!");
    } catch (err) {
      console.error(err);
      alert("Gagal menambah data!");
    }
  };

  return (
    <div className="container">
      <h1>Data Siswa</h1>
      <button className="btn-add" onClick={handleAddClick}>
        Tambah
      </button>

      {/* 🧾 Modal Edit */}
      {editData && (
        <div className="modal-overlay" onClick={() => setEditData(null)}>
          <div className="edit-form" onClick={(e) => e.stopPropagation()}>
            <h3>Edit Data Siswa</h3>

            <input
              type="text"
              value={editData.nama}
              onChange={(e) =>
                setEditData({ ...editData, nama: e.target.value })
              }
              placeholder="Nama"
            />
            <input
              type="text"
              value={editData.alamat}
              onChange={(e) =>
                setEditData({ ...editData, alamat: e.target.value })
              }
              placeholder="Alamat"
            />
            <input
              type="date"
              value={isoToInputDate(editData.tanggal)}
              onChange={(e) =>
                setEditData({
                  ...editData,
                  tanggal: inputDateToIso(e.target.value),
                })
              }
            />
            <input
              type="text"
              value={editData.jurusan}
              onChange={(e) =>
                setEditData({ ...editData, jurusan: e.target.value })
              }
              placeholder="Jurusan"
            />

            <div style={{ textAlign: "right", marginTop: "10px" }}>
              <button onClick={handleUpdate} className="btn-save">
                Simpan
              </button>
              <button onClick={() => setEditData(null)} className="btn-cancel">
                Batal
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 🆕 Modal Tambah Data */}
      {addData && (
        <div className="modal-overlay" onClick={() => setAddData(null)}>
          <div className="edit-form" onClick={(e) => e.stopPropagation()}>
            <h3>Tambah Data Siswa</h3>

            <input
              type="text"
              value={addData.kode}
              onChange={(e) => setAddData({ ...addData, kode: e.target.value })}
              placeholder="Kode Siswa"
            />
            <input
              type="text"
              value={addData.nama}
              onChange={(e) => setAddData({ ...addData, nama: e.target.value })}
              placeholder="Nama Siswa"
            />
            <input
              type="text"
              value={addData.alamat}
              onChange={(e) =>
                setAddData({ ...addData, alamat: e.target.value })
              }
              placeholder="Alamat Siswa"
            />
            <input
              type="date"
              value={addData.tanggal ? isoToInputDate(addData.tanggal) : ""}
              onChange={(e) =>
                setAddData({
                  ...addData,
                  tanggal: inputDateToIso(e.target.value),
                })
              }
            />
            <input
              type="text"
              value={addData.jurusan}
              onChange={(e) =>
                setAddData({ ...addData, jurusan: e.target.value })
              }
              placeholder="Jurusan"
            />

            <div style={{ textAlign: "right", marginTop: "10px" }}>
              <button onClick={handleAddSave} className="btn-save">
                Simpan
              </button>
              <button onClick={() => setAddData(null)} className="btn-cancel">
                Batal
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 📋 Tabel Data */}
      <table className="siswa-table">
        <thead>
          <tr>
            <th>No</th>
            <th>Kode Siswa</th>
            <th>Nama Siswa</th>
            <th>Alamat Siswa</th>
            <th>Tanggal Lahir</th>
            <th>Jurusan</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {data && data.length > 0 ? (
            data.map((siswa, index) => (
              <tr key={siswa.id}>
                <td>{index + 1}</td>
                <td>{siswa.kode}</td>
                <td>{siswa.nama}</td>
                <td>{siswa.alamat}</td>
                <td>{formatDate(siswa.tanggal)}</td>
                <td>{siswa.jurusan}</td>
                <td>
                  <button
                    className="btn-edit"
                    onClick={() => handleEdit(siswa)}
                  >
                    Edit
                  </button>
                  <button
                    className="btn-delete"
                    onClick={() => handleDelete(siswa.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="7">Tidak ada data</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default App;
