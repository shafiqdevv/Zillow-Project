import { Link } from "react-router-dom";
import { Pencil, Trash2 } from "lucide-react";

function PropertyActions({ propertyId, onDelete, variant = "table" }) {
  const isMobile = variant === "mobile";

  return (
    <div className="flex items-center gap-2">
      <Link
        to={`/admin/edit-property/${propertyId}`}
        className={
          isMobile
            ? "p-2 rounded-lg text-blue-600 bg-blue-50 hover:bg-blue-100"
            : "p-2 rounded-lg text-blue-600 hover:bg-blue-50"
        }
        title="Edit property"
      >
        <Pencil size={17} />
      </Link>
      <button
        onClick={() => onDelete(propertyId)}
        className={
          isMobile
            ? "p-2 rounded-lg text-red-600 bg-red-50 hover:bg-red-100"
            : "p-2 rounded-lg text-red-600 hover:bg-red-50"
        }
        title="Delete property"
      >
        <Trash2 size={17} />
      </button>
    </div>
  );
}

export default PropertyActions;