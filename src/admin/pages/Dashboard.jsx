
import {
  House,
  Users,
  MessageSquare,
  Eye,
  Plus,
  ArrowUpRight,
  MapPin,
} from "lucide-react";

const stats = [
  {
    title: "Total Properties",
    value: "120",
    icon: House,
    color: "bg-blue-100 text-blue-600",
  },
  {
    title: "Total Users",
    value: "450",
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

const recentProperties = [
  {
    id: 1,
    title: "Modern Family House",
    location: "Kabul, Afghanistan",
    price: "$150,000",
    status: "For Sale",
  },
  {
    id: 2,
    title: "Luxury Apartment",
    location: "Herat, Afghanistan",
    price: "$85,000",
    status: "For Sale",
  },
  {
    id: 3,
    title: "Beautiful Villa",
    location: "Mazar-i-Sharif, Afghanistan",
    price: "$200,000",
    status: "For Rent",
  },
];

const recentInquiries = [
  {
    id: 1,
    name: "Ahmad Khan",
    property: "Modern Family House",
    date: "Dec 05, 2026",
  },
  {
    id: 2,
    name: "Mohammad Ali",
    property: "Luxury Apartment",
    date: "Dec 04, 2026",
  },
  {
    id: 3,
    name: "Farid Ahmad",
    property: "Beautiful Villa",
    date: "Dec 03, 2026",
  },
];

function Dashboard() {
  return (
    <div className="space-y-8">

      {/* Page Heading */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            Dashboard Overview
          </h1>
          <p className="text-gray-500 mt-1">
            Welcome back! Here's what's happening with your properties.
          </p>
        </div>

        <a
          href="/admin/add-property"
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-lg transition"
        >
          <Plus size={18} />
          Add Property
        </a>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">{stat.title}</p>
                  <h2 className="text-2xl font-bold text-gray-800 mt-2">
                    {stat.value}
                  </h2>
                </div>

                <div className={`p-3 rounded-lg ${stat.color}`}>
                  <Icon size={23} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Recent Properties */}
      <section className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="flex items-center justify-between p-5 border-b">
          <h2 className="text-lg font-semibold text-gray-800">
            Recent Properties
          </h2>

          <a
            href="/admin/properties"
            className="text-sm text-blue-600 hover:text-blue-700 flex items-center gap-1"
          >
            View All <ArrowUpRight size={16} />
          </a>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 text-gray-500 text-sm">
              <tr>
                <th className="px-5 py-3">Property</th>
                <th className="px-5 py-3">Location</th>
                <th className="px-5 py-3">Price</th>
                <th className="px-5 py-3">Status</th>
              </tr>
            </thead>

            <tbody>
              {recentProperties.map((property) => (
                <tr key={property.id} className="border-t">
                  <td className="px-5 py-4 font-medium text-gray-800">
                    {property.title}
                  </td>

                  <td className="px-5 py-4 text-gray-500">
                    <span className="flex items-center gap-1">
                      <MapPin size={15} />
                      {property.location}
                    </span>
                  </td>

                  <td className="px-5 py-4 font-semibold text-gray-800">
                    {property.price}
                  </td>

                  <td className="px-5 py-4">
                    <span className="bg-green-100 text-green-700 text-xs px-3 py-1 rounded-full">
                      {property.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Recent Inquiries */}
      <section className="bg-white rounded-xl border border-gray-200 shadow-sm">
        <div className="p-5 border-b">
          <h2 className="text-lg font-semibold text-gray-800">
            Recent Inquiries
          </h2>
        </div>

        <div className="divide-y">
          {recentInquiries.map((inquiry) => (
            <div
              key={inquiry.id}
              className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
            >
              <div>
                <h3 className="font-medium text-gray-800">
                  {inquiry.name}
                </h3>
                <p className="text-sm text-gray-500 mt-1">
                  {inquiry.property}
                </p>
              </div>

              <span className="text-sm text-gray-400">
                {inquiry.date}
              </span>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}

export default Dashboard;
