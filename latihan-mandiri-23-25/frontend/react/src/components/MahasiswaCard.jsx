
function MahasiswaCard({ id, nama, nim, isLoggedIn, onEdit, onHapus }) {
  return (
    <div className="card">
      <h3>{nama}</h3>
      <p>NIM: {nim}</p>

      {isLoggedIn && (
        <div className="card-actions">
          <button
            type="button"
            onClick={() => onEdit(id)}
          >
            Edit
          </button>

          <button
            type="button"
            onClick={() => onHapus(id, nama)}
          >
            Hapus
          </button>
        </div>
      )}
    </div>
  );
}

export default MahasiswaCard;
