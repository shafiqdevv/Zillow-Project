import { useEffect, useState } from "react";
import { Search, Trash2, ShieldCheck } from "lucide-react";
import api from "../../services/api";

function Users() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const response = await api.get("users/");
      setUsers(response.data.results || response.data);
      setError("");
    } catch (err) {
      console.log("STATUS:", err.response?.status);
      console.log("ERROR:", err.response?.data);
      console.log("MESSAGE:", err.message);

      setError("Failed to load users.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const deleteUser = async (id) => {
    if (!window.confirm("Are you sure you want to delete this user?")) {
      return;
    }

    try {
      await api.delete(`users/${id}/`);
      setUsers((prev) => prev.filter((user) => user.id !== id));
    } catch (err) {
      console.error("Delete user error:", err.response?.data);
      alert("Failed to delete user.");
    }
  };

  const filteredUsers = users.filter((user) =>
    `${user.username} ${user.email} ${user.role}`
      .toLowerCase()
      .includes(search.toLowerCase()),
  );

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Users</h1>
        <p className="mt-1 text-gray-500">Manage registered users.</p>
      </div>

      <div className="mb-5 flex items-center gap-3 rounded-lg border bg-white px-4 py-3">
        <Search size={20} className="text-gray-400" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search users..."
          className="w-full outline-none"
        />
      </div>

      <div className="overflow-x-auto rounded-xl border bg-white">
        <table className="w-full text-left">
          <thead className="bg-gray-50 text-sm text-gray-600">
            <tr>
              <th className="p-4">Username</th>
              <th className="p-4">Email</th>
              <th className="p-4">Role</th>
              <th className="p-4">Joined</th>
              <th className="p-4">Actions</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan="5" className="p-8 text-center">
                  Loading users...
                </td>
              </tr>
            ) : error ? (
              <tr>
                <td colSpan="5" className="p-8 text-center text-red-500">
                  {error}
                </td>
              </tr>
            ) : filteredUsers.length === 0 ? (
              <tr>
                <td colSpan="5" className="p-8 text-center text-gray-500">
                  No users found.
                </td>
              </tr>
            ) : (
              filteredUsers.map((user) => (
                <tr key={user.id} className="border-t text-sm">
                  <td className="p-4 font-medium">{user.username}</td>
                  <td className="p-4">{user.email}</td>

                  <td className="p-4">
                    <span className="inline-flex items-center gap-1 rounded-full bg-blue-100 px-3 py-1 text-xs text-blue-700">
                      {user.role === "Admin" && <ShieldCheck size={14} />}
                      {user.role}
                    </span>
                  </td>

                  <td className="p-4">
                    {new Date(user.date_joined).toLocaleDateString()}
                  </td>

                  <td className="p-4">
                    {!user.is_staff && (
                      <button
                        onClick={() => deleteUser(user.id)}
                        className="text-red-500 hover:text-red-700"
                        title="Delete user"
                      >
                        <Trash2 size={18} />
                      </button>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Users;
