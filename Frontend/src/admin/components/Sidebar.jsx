
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  House,
  PlusCircle,
  MessageSquare,
  Users,
  Tags,
  Settings,
  LogOut,
} from "lucide-react";

const menuItems = [
  {
    name: "Dashboard",
    path: "/admin/dashboard",
    icon: LayoutDashboard,
  },
  {
    name: "Properties",
    path: "/admin/properties",
    icon: House,
  },
  {
    name: "Add Property",
    path: "/admin/add-property",
    icon: PlusCircle,
  },
  {
    name: "Inquiries",
    path: "/admin/inquiries",
    icon: MessageSquare,
  },
  {
    name: "Users",
    path: "/admin/users",
    icon: Users,
  },
  {
    name: "Tags",
    path: "/admin/tags",
    icon: Tags,
  },
];

function Sidebar({ onNavigate }) {
  return (
    <aside className="fixed top-0 w-64 min-h-screen bg-[#f5f8fc] shadow-lg text- flex flex-col">
      {/* Logo */}
      <div className="px-6 py-5 border-b border-slate-700">
        <h1 className="text-2xl font-bold">Zillow Admin</h1>
        <p className="text-sm text-slate-700 mt-1">
          Management Panel
        </p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-6">
        <p className="text-xs font-semibold text-slate-700 mb-4 px-3">
          MAIN MENU
        </p>

        <div className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={onNavigate}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-3 rounded-lg transition ${
                    isActive
                      ? "bg-blue-600 text-white"
                      : "text-slate-700 hover:bg-slate-600 hover:text-white"
                  }`
                }
              >
                <Icon size={20} />
                <span className="font-medium">{item.name}</span>
              </NavLink>
            );
          })}
        </div>

        {/* Preferences */}
        <p className="text-xs font-semibold text-slate-700 mt-10 mb-4 px-3">
          PREFERENCES
        </p>

        <NavLink
          to="/admin/settings"
          className={({ isActive }) =>
            `flex items-center gap-3 px-3 py-3 rounded-lg transition ${
              isActive
                ? "bg-blue-600 text-white"
                : "text-slate-700 hover:bg-slate-600 hover:text-white"
            }`
          }
        >
          <Settings size={20} />
          <span className="font-medium">Settings</span>
        </NavLink>
      </nav>

      {/* Logout */}
      <div className="p-4 border-t border-slate-700">
        <button className="flex items-center gap-3 px-3 py-3 w-full rounded-lg text-slate-700 hover:bg-red-500/10 hover:text-red-400 transition">
          <LogOut size={20} />
          <span className="font-medium">Logout</span>
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;
