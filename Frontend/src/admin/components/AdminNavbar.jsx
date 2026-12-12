
import { Search, Bell, UserCircle, Menu } from "lucide-react";

function AdminNavbar({ onMenuClick }) {
  return (
    <header className="h-16 bg-gray-100 border-b border-gray-400 px-3 sm:px-6 flex items-center justify-between">

      {/* Left Side */}
      <div className="flex items-center min-w-0">
        <button
          onClick={onMenuClick}
          className="mr-3 rounded-lg p-2 text-gray-600 hover:bg-gray-100 lg:hidden"
        >
          <Menu size={22} />
        </button>

        <h2 className="text-base sm:text-lg font-semibold text-gray-800">
          Admin Panel
        </h2>
      </div>

      {/* Right Side */}
      <div className="flex items-center gap-3 sm:gap-5">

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
        <div className="flex items-center gap-2 border-l pl-3 sm:pl-5">
          <UserCircle size={28} className="text-gray-500" />

          <div className="hidden sm:block">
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
