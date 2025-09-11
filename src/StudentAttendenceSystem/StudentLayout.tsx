import React, { useState } from "react";
import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import { BookOpen, Calendar, Home, User, Menu, X, Bell, Settings, LogOut } from "lucide-react";

const StudentLayout = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { name: "Dashboard", path: "/student/dashboard", icon: <Home className="w-4 h-4 sm:w-5 sm:h-5" /> },
    { name: "Attendance", path: "/student/attendance", icon: <Calendar className="w-4 h-4 sm:w-5 sm:h-5" /> },
    { name: "Homework", path: "/student/homework", icon: <BookOpen className="w-4 h-4 sm:w-5 sm:h-5" /> },
    { name: "Profile", path: "/student/profile", icon: <User className="w-4 h-4 sm:w-5 sm:h-5" /> },
  ];

  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

  const handleLogout = () => {
    localStorage.clear();
    sessionStorage.clear();
    navigate("/");
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={toggleMobileMenu}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-52 bg-white shadow-lg transform transition-transform duration-300 ease-in-out
        ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}
      >
        <div className="p-3 sm:p-4">
          {/* Mobile Header */}
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg sm:text-xl font-bold text-blue-600">Student Portal</h2>
            <button
              onClick={toggleMobileMenu}
              className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <X className="w-5 h-5 text-gray-600" />
            </button>
          </div>

          <nav className="space-y-1 sm:space-y-2">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`flex items-center px-2 sm:px-3 py-2 sm:py-3 rounded-lg transition text-sm sm:text-base ${
                  location.pathname === item.path
                    ? "bg-blue-600 text-white"
                    : "text-gray-700 hover:bg-blue-50"
                }`}
              >
                <span className="mr-2 sm:mr-3">{item.icon}</span>
                {item.name}
              </Link>
            ))}
          </nav>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 lg:ml-52">
        {/* Global Header */}
        <div className="bg-white shadow-sm border-b px-3 py-2 sm:px-4 sm:py-3 flex items-center justify-between">
          {/* Left side: Mobile menu toggle + title */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            <button
              onClick={toggleMobileMenu}
              className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <Menu className="w-5 h-5 text-gray-600" />
            </button>
            <h1 className="text-base sm:text-lg font-semibold text-gray-800">Student Portal</h1>
          </div>

          {/* Right side: icons & profile */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            <Bell className="w-5 h-5 text-gray-400 hover:text-gray-600 cursor-pointer" />
            <Settings className="w-5 h-5 text-gray-400 hover:text-gray-600 cursor-pointer" />
            <div
              className="w-8 h-8 bg-indigo-600 rounded-full flex items-center justify-center cursor-pointer"
              onClick={() => navigate("/student/profile")}
            >
              <User className="h-4 w-4 text-white" />
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center space-x-1 px-2 py-1 bg-red-100 text-red-700 rounded-lg hover:bg-red-200"
            >
              <LogOut className="h-4 w-4" />
              <span className="text-xs font-medium">Logout</span>
            </button>
          </div>
        </div>

        {/* Page Content */}
        <div className="p-3 sm:p-4 lg:p-5">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default StudentLayout;
