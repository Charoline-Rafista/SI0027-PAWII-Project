
function ProdiItem({ prodi, isLoggedIn, onEdit, onHapus }) {
  return (
    <div className="prodi-item">
      <h3>{prodi.nama}</h3>
      <p>Jenjang: {prodi.jenjang}</p>

      {isLoggedIn && (
        <div className="prodi-actions">
          <button onClick={() => onEdit(prodi._id)}>
            Edit
          </button>

          <button
            className="delete-button"
            onClick={() => onHapus(prodi._id, prodi.nama)}
          >
            Hapus
          </button>
        </div>
      )}
    </div>
  );
}

export default ProdiItem;
