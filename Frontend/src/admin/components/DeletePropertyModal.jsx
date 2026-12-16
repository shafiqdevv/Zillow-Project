
import { Trash2, X, AlertTriangle } from "lucide-react";

function DeletePropertyModal({
  property,
  onCancel,
  onConfirm,
  deleting,
}) {
  if (!property) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">

      <div className="bg-white w-full max-w-md rounded-2xl shadow-xl">

        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b">
          <h2 className="text-lg font-semibold text-gray-800">
            Delete Property
          </h2>

          <button
            onClick={onCancel}
            disabled={deleting}
            className="text-gray-400 hover:text-gray-600 transition"
          >
            <X size={22} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 text-center">

          <div className="w-14 h-14 mx-auto flex items-center justify-center bg-red-100 rounded-full">
            <AlertTriangle size={28} className="text-red-600" />
          </div>

          <h3 className="text-lg font-semibold text-gray-800 mt-4">
            Are you sure?
          </h3>

          <p className="text-sm text-gray-500 mt-2">
            You are about to delete this property. This action
            cannot be undone.
          </p>

          <div className="mt-5 p-3 bg-gray-50 rounded-lg text-left">
            <p className="text-sm font-medium text-gray-800">
              {property.title || `Property #${property.id}`}
            </p>

            <p className="text-xs text-gray-500 mt-1">
              ID: {String(property.id).padStart(5, "0")}
            </p>

            <p className="text-sm text-gray-600 mt-1">
              {property.location}
            </p>
          </div>

        </div>

        {/* Actions */}
        <div className="flex gap-3 p-5 border-t">

          <button
            onClick={onCancel}
            disabled={deleting}
            className="flex-1 px-4 py-2.5 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition disabled:opacity-50"
          >
            Cancel
          </button>

          <button
            onClick={onConfirm}
            disabled={deleting}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-red-600 hover:bg-red-700 text-white rounded-lg transition disabled:opacity-50"
          >
            <Trash2 size={17} />
            {deleting ? "Deleting..." : "Delete"}
          </button>

        </div>

      </div>
    </div>
  );
}

export default DeletePropertyModal;
