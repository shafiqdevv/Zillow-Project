
import { Search, Bell, UserCircle } from "lucide-react";

function AdminNavbar() {
  return (
    <header className="h-16 bg-white border-b border-gray-200 px-6 flex items-center justify-between">

      {/* Left Side */}
      <div>
        <h2 className="text-lg font-semibold text-gray-800">
          Admin Panel
        </h2>
      </div>

      {/* Right Side */}
      <div className="flex items-center gap-5">

        {/* Search */}
        <button className="text-gray-500 hover:text-blue-600">
          <Search size={20} />
        </button>

        {/* Notifications */}
        <button className="relative text-gray-500 hover:text-blue-600">
          <Bell size={20} />
          <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>

        {/* Admin Profile */}
        <div className="flex items-center gap-2 border-l pl-5">
          <UserCircle size={30} className="text-gray-500" />

          <div>
            <p className="text-sm font-semibold text-gray-800">
              Admin
            </p>
            <p className="text-xs text-gray-500">
              Administrator
            </p>
          </div>
        </div>

      </div>
    </header>
  );
}

export default AdminNavbar;
