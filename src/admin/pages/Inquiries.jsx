
import { useState } from "react";
import { Search, Eye, Trash2 } from "lucide-react";

function Inquiries() {
  const [inquiries, setInquiries] = useState([
    {
      id: 1,
      name: "Ahmad",
      email: "ahmad@example.com",
      subject: "Interested in a house",
      message: "I would like to know more about this property.",
      date: "2026-12-01",
      status: "New",
    },
    {
      id: 2,
      name: "Mohammad",
      email: "mohammad@example.com",
      subject: "Property price",
      message: "Is the price negotiable?",
      date: "2026-12-02",
      status: "Read",
    },
  ]);

  const [search, setSearch] = useState("");

  const filteredInquiries = inquiries.filter((item) =>
    `${item.name} ${item.email} ${item.subject}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const deleteInquiry = (id) => {
    if (window.confirm("Delete this inquiry?")) {
      setInquiries((prev) => prev.filter((item) => item.id !== id));
    }
  };

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">
          Inquiries
        </h1>
        <p className="mt-1 text-gray-500">
          Manage messages from your customers.
        </p>
      </div>

      <div className="mb-5 flex items-center gap-3 rounded-lg border bg-white px-4 py-3">
        <Search size={20} className="text-gray-400" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search inquiries..."
          className="w-full outline-none"
        />
      </div>

      <div className="overflow-x-auto rounded-xl border bg-white">
        <table className="w-full text-left">
          <thead className="bg-gray-50 text-sm text-gray-600">
            <tr>
              <th className="p-4">Name</th>
              <th className="p-4">Email</th>
              <th className="p-4">Subject</th>
              <th className="p-4">Date</th>
              <th className="p-4">Status</th>
              <th className="p-4">Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredInquiries.map((item) => (
              <tr key={item.id} className="border-t text-sm">
                <td className="p-4 font-medium">{item.name}</td>
                <td className="p-4">{item.email}</td>
                <td className="p-4">{item.subject}</td>
                <td className="p-4">{item.date}</td>
                <td className="p-4">
                  <span className={`rounded-full px-3 py-1 text-xs ${
                    item.status === "New"
                      ? "bg-blue-100 text-blue-700"
                      : "bg-gray-100 text-gray-600"
                  }`}>
                    {item.status}
                  </span>
                </td>
                <td className="p-4">
                  <button
                    onClick={() => alert(item.message)}
                    className="mr-3 text-blue-600 hover:text-blue-800"
                    title="View message"
                  >
                    <Eye size={18} />
                  </button>

                  <button
                    onClick={() => deleteInquiry(item.id)}
                    className="text-red-500 hover:text-red-700"
                    title="Delete inquiry"
                  >
                    <Trash2 size={18} />
                  </button>
                </td>
              </tr>
            ))}

            {filteredInquiries.length === 0 && (
              <tr>
                <td colSpan="6" className="p-8 text-center text-gray-500">
                  No inquiries found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Inquiries;
