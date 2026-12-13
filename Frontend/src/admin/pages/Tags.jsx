
import { useEffect, useState } from "react";
import { Plus, Search, Tag, Trash2, Edit } from "lucide-react";

import {
  getTags,
  createTag,
  updateTag,
  deleteTag,
} from "../../services/tagService";

import TagForm from "../components/TagForm";

function Tags() {
  const [tags, setTags] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedTag, setSelectedTag] = useState(null);

  useEffect(() => {
    fetchTags();
  }, []);

  // Fetch tags
  const fetchTags = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getTags();
      setTags(Array.isArray(data) ? data : data.results || []);
    } catch (err) {
      console.error("Error fetching tags:", err);
      setError("Failed to load tags.");
    } finally {
      setLoading(false);
    }
  };

  // Open add form
  const handleAdd = () => {
    setSelectedTag(null);
    setIsFormOpen(true);
  };

  // Open edit form
  const handleEdit = (tag) => {
    setSelectedTag(tag);
    setIsFormOpen(true);
  };

  // Create or update tag
  const handleSubmit = async (formData) => {
    try {
      if (selectedTag) {
        const updatedTag = await updateTag(selectedTag.id, formData);

        setTags((prev) =>
          prev.map((tag) =>
            tag.id === selectedTag.id ? updatedTag : tag
          )
        );
      } else {
        const newTag = await createTag(formData);
        setTags((prev) => [...prev, newTag]);
      }

      setIsFormOpen(false);
      setSelectedTag(null);
    } catch (err) {
      console.error("Error saving tag:", err);
      alert(
        err.response?.data?.name?.[0] ||
        "Failed to save tag. Please try again."
      );
    }
  };

  // Delete tag
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this tag?")) {
      return;
    }

    try {
      await deleteTag(id);
      setTags((prev) => prev.filter((tag) => tag.id !== id));
    } catch (err) {
      console.error("Error deleting tag:", err);
      alert("Failed to delete tag.");
    }
  };

  const filteredTags = tags.filter((tag) =>
    tag.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Tags</h1>
          <p className="text-gray-500 mt-1">
            Manage property tags in your application.
          </p>
        </div>

        <button
          onClick={handleAdd}
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          <Plus size={18} />
          Add Tag
        </button>
      </div>

      {/* Statistics */}
      <div className="bg-white border rounded-xl p-5">
        <div className="flex items-center gap-3">
          <div className="bg-blue-100 p-3 rounded-lg">
            <Tag className="text-blue-600" size={22} />
          </div>

          <div>
            <p className="text-sm text-gray-500">Total Tags</p>
            <h2 className="text-2xl font-bold">
              {loading ? "..." : tags.length}
            </h2>
          </div>
        </div>
      </div>

      {/* Search */}
      <div className="bg-white border rounded-xl p-4">
        <div className="relative">
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            size={18}
          />

          <input
            type="text"
            placeholder="Search tags..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full border rounded-lg pl-10 pr-4 py-2 outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Tags Table */}
      <div className="bg-white border rounded-xl overflow-hidden">
        {loading ? (
          <p className="p-6 text-center text-gray-500">
            Loading tags...
          </p>
        ) : error ? (
          <p className="p-6 text-center text-red-500">{error}</p>
        ) : filteredTags.length === 0 ? (
          <p className="p-6 text-center text-gray-500">
            No tags found.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-50 text-gray-600 text-sm">
                <tr>
                  <th className="px-6 py-4">ID</th>
                  <th className="px-6 py-4">Tag Name</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y">
                {filteredTags.map((tag) => (
                  <tr key={tag.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-gray-500">
                      {tag.id}
                    </td>

                    <td className="px-6 py-4 font-medium text-gray-900">
                      {tag.name}
                    </td>

                    <td className="px-6 py-4">
                      <div className="flex justify-end gap-2">
                        <button
                          onClick={() => handleEdit(tag)}
                          className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg"
                          title="Edit tag"
                        >
                          <Edit size={18} />
                        </button>

                        <button
                          onClick={() => handleDelete(tag.id)}
                          className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                          title="Delete tag"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Tag Form */}
      <TagForm
        isOpen={isFormOpen}
        onClose={() => {
          setIsFormOpen(false);
          setSelectedTag(null);
        }}
        onSubmit={handleSubmit}
        initialData={selectedTag}
      />

    </div>
  );
}

export default Tags;
