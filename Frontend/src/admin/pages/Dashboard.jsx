
import { useEffect, useState } from "react";

import {
  House,
  Users,
  MessageSquare,
  Eye,
  Plus,
  ArrowUpRight,
  MapPin,
} from "lucide-react";

import { getProperties } from "../../services/propertyService";
import { getUsers } from "../../services/userService";

function Dashboard() {
  const [properties, setProperties] = useState([]);
  const [users, setUsers] = useState([]);

  const [loading, setLoading] = useState(true);
  const [usersLoading, setUsersLoading] = useState(true);

  const [error, setError] = useState("");
  const [usersError, setUsersError] = useState("");

  useEffect(function () {
    async function fetchProperties() {
      try {
        setLoading(true);
        setError("");

        const data = await getProperties();

        setProperties(
          Array.isArray(data) ? data : data.results || []
        );
      } catch (error) {
        console.error("Error fetching properties:", error);
        setError("Failed to load properties.");
      } finally {
        setLoading(false);
      }
    }

    async function fetchUsers() {
      try {
        setUsersLoading(true);
        setUsersError("");

        const data = await getUsers();

        setUsers(
          Array.isArray(data) ? data : data.results || []
        );
      } catch (error) {
        console.error("Error fetching users:", error);
        setUsersError("Failed to load users.");
      } finally {
        setUsersLoading(false);
      }
    }

    fetchProperties();
    fetchUsers();
  }, []);

  const stats = [
    {
      title: "Total Properties",
      value: loading ? "..." : properties.length,
      icon: House,
      color: "bg-blue-100 text-blue-600",
    },
    {
      title: "Total Users",
      value: usersLoading ? "..." : users.length,
      icon: Users,
      color: "bg-green-100 text-green-600",
    },
    {
      title: "Total Inquiries",
      value: "32",
      icon: MessageSquare,
      color: "bg-purple-100 text-purple-600",
    },
    {
      title: "Property Views",
      value: "2,400",
      icon: Eye,
      color: "bg-orange-100 text-orange-600",
    },
  ];

  const recentProperties = [...properties]
    .sort(function (a, b) {
      return new Date(b.created_at) - new Date(a.created_at);
    })
    .slice(0, 5);

  function getStatusLabel(status) {
    const statusMap = {
      for_sale: "For Sale",
      for_rent: "For Rent",
      sold: "Sold",
      rented: "Rented",
    };

    return statusMap[status] || status;
  }

  function getStatusColor(status) {
    if (status === "for_sale") {
      return "bg-green-100 text-green-700";
    }

    if (status === "for_rent") {
      return "bg-blue-100 text-blue-700";
    }

    if (status === "sold") {
      return "bg-gray-100 text-gray-700";
    }

    return "bg-orange-100 text-orange-700";
  }

  return (
    <div className="space-y-8">

      {/* Page Heading */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            Dashboard Overview
          </h1>

          <p className="mt-1 text-gray-500">
            Welcome back! Here's what's happening with your properties.
          </p>
        </div>

        <a
          href="/admin/add-property"
          className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-white transition hover:bg-blue-700"
        >
          <Plus size={18} />
          Add Property
        </a>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map(function (stat) {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">
                    {stat.title}
                  </p>

                  <h2 className="mt-2 text-2xl font-bold text-gray-800">
                    {stat.value}
                  </h2>
                </div>

                <div className={`rounded-lg p-3 ${stat.color}`}>
                  <Icon size={23} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {usersError && (
        <p className="rounded-lg bg-red-50 p-4 text-red-600">
          {usersError}
        </p>
      )}

      {/* Recent Properties */}
      <section className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b p-5">
          <h2 className="text-lg font-semibold text-gray-800">
            Recent Properties
          </h2>

          <a
            href="/admin/properties"
            className="flex items-center gap-1 text-sm text-blue-600 hover:text-blue-700"
          >
            View All <ArrowUpRight size={16} />
          </a>
        </div>

        {loading ? (
          <p className="p-5 text-center text-gray-500">
            Loading properties...
          </p>
        ) : error ? (
          <p className="p-5 text-center text-red-600">
            {error}
          </p>
        ) : recentProperties.length === 0 ? (
          <p className="p-5 text-center text-gray-500">
            No properties found.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-50 text-sm text-gray-500">
                <tr>
                  <th className="px-5 py-3">Property</th>
                  <th className="px-5 py-3">Location</th>
                  <th className="px-5 py-3">Price</th>
                  <th className="px-5 py-3">Status</th>
                </tr>
              </thead>

              <tbody>
                {recentProperties.map(function (property) {
                  return (
                    <tr key={property.id} className="border-t">
                      <td className="px-5 py-4 font-medium text-gray-800">
                        {property.title}
                      </td>

                      <td className="px-5 py-4 text-gray-500">
                        <span className="flex items-center gap-1">
                          <MapPin size={15} />
                          {property.city}, {property.zip_code}
                        </span>
                      </td>

                      <td className="px-5 py-4 font-semibold text-gray-800">
                        ${Number(property.price).toLocaleString()}
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`rounded-full px-3 py-1 text-xs ${getStatusColor(property.status)}`}
                        >
                          {getStatusLabel(property.status)}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Recent Inquiries - Placeholder */}
      <section className="rounded-xl border border-gray-200 bg-white shadow-sm">
        <div className="border-b p-5">
          <h2 className="text-lg font-semibold text-gray-800">
            Recent Inquiries
          </h2>
        </div>

        <p className="p-5 text-center text-gray-500">
          Inquiries will appear here when we connect the Inquiries API.
        </p>
      </section>

    </div>
  );
}

export default Dashboard;
