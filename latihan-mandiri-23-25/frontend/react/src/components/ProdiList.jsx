
import ProdiItem from "./ProdiItem";

function ProdiList({ prodi, isLoggedIn, onEdit, onHapus }) {
  if (prodi.length === 0) {
    return <p>Belum ada data program studi.</p>;
  }

  return (
    <div className="prodi-list">
      {prodi.map((item) => (
        <ProdiItem
          key={item._id}
          prodi={item}
          isLoggedIn={isLoggedIn}
          onEdit={onEdit}
          onHapus={onHapus}
        />
      ))}
    </div>
  );
}

export default ProdiList;
