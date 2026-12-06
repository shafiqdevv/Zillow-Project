
import { useState } from "react";
import { Search, Trash2, ShieldCheck } from "lucide-react";

function Users() {
  const [users, setUsers] = useState([
    {
      id: 1,
      name: "Ahmad Khan",
      email: "ahmad@example.com",
      role: "User",
      joined: "2026-11-20",
      status: "Active",
    },
    {
      id: 2,
      name: "Mohammad Ali",
      email: "mohammad@example.com",
      role: "Admin",
      joined: "2026-11-22",
      status: "Active",
    },
    {
      id: 3,
      name: "Farid Ahmad",
      email: "farid@example.com",
      role: "User",
      joined: "2026-11-25",
      status: "Active",
    },
  ]);

  const [search, setSearch] = useState("");

  const filteredUsers = users.filter((user) =>
    `${user.name} ${user.email} ${user.role}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const deleteUser = (id) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      setUsers((prev) => prev.filter((user) => user.id !== id));
    }
  };

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Users</h1>
        <p className="mt-1 text-gray-500">
          Manage registered users.
        </p>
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
              <th className="p-4">Name</th>
              <th className="p-4">Email</th>
              <th className="p-4">Role</th>
              <th className="p-4">Joined</th>
              <th className="p-4">Status</th>
              <th className="p-4">Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredUsers.map((user) => (
              <tr key={user.id} className="border-t text-sm">
                <td className="p-4 font-medium">{user.name}</td>
                <td className="p-4">{user.email}</td>

                <td className="p-4">
                  <span className="inline-flex items-center gap-1 rounded-full bg-blue-100 px-3 py-1 text-xs text-blue-700">
                    {user.role === "Admin" && <ShieldCheck size={14} />}
                    {user.role}
                  </span>
                </td>

                <td className="p-4">{user.joined}</td>

                <td className="p-4">
                  <span className="rounded-full bg-green-100 px-3 py-1 text-xs text-green-700">
                    {user.status}
                  </span>
                </td>

                <td className="p-4">
                  <button
                    onClick={() => deleteUser(user.id)}
                    className="text-red-500 hover:text-red-700"
                    title="Delete user"
                  >
                    <Trash2 size={18} />
                  </button>
                </td>
              </tr>
            ))}

            {filteredUsers.length === 0 && (
              <tr>
                <td colSpan="6" className="p-8 text-center text-gray-500">
                  No users found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Users;
