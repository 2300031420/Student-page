import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import { BookOpen, Calendar, Home, User, Menu, X, Bell, Settings, LogOut } from "lucide-react";
const StudentLayout = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const navItems = [
        { name: "Dashboard", path: "/student/dashboard", icon: _jsx(Home, { className: "w-4 h-4 sm:w-5 sm:h-5" }) },
        { name: "Attendance", path: "/student/attendance", icon: _jsx(Calendar, { className: "w-4 h-4 sm:w-5 sm:h-5" }) },
        { name: "Homework", path: "/student/homework", icon: _jsx(BookOpen, { className: "w-4 h-4 sm:w-5 sm:h-5" }) },
        { name: "Profile", path: "/student/profile", icon: _jsx(User, { className: "w-4 h-4 sm:w-5 sm:h-5" }) },
    ];
    const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);
    const handleLogout = () => {
        localStorage.clear();
        sessionStorage.clear();
        navigate("/");
    };
    return (_jsxs("div", { className: "flex min-h-screen bg-gray-100", children: [isMobileMenuOpen && (_jsx("div", { className: "fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden", onClick: toggleMobileMenu })), _jsx("aside", { className: `fixed inset-y-0 left-0 z-50 w-52 bg-white shadow-lg transform transition-transform duration-300 ease-in-out
        ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`, children: _jsxs("div", { className: "p-3 sm:p-4", children: [_jsxs("div", { className: "flex items-center justify-between mb-6", children: [_jsx("h2", { className: "text-lg sm:text-xl font-bold text-blue-600", children: "Student Portal" }), _jsx("button", { onClick: toggleMobileMenu, className: "lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors", children: _jsx(X, { className: "w-5 h-5 text-gray-600" }) })] }), _jsx("nav", { className: "space-y-1 sm:space-y-2", children: navItems.map((item) => (_jsxs(Link, { to: item.path, onClick: () => setIsMobileMenuOpen(false), className: `flex items-center px-2 sm:px-3 py-2 sm:py-3 rounded-lg transition text-sm sm:text-base ${location.pathname === item.path
                                    ? "bg-blue-600 text-white"
                                    : "text-gray-700 hover:bg-blue-50"}`, children: [_jsx("span", { className: "mr-2 sm:mr-3", children: item.icon }), item.name] }, item.path))) })] }) }), _jsxs("main", { className: "flex-1 lg:ml-52", children: [_jsxs("div", { className: "bg-white shadow-sm border-b px-3 py-2 sm:px-4 sm:py-3 flex items-center justify-between", children: [_jsxs("div", { className: "flex items-center space-x-2 sm:space-x-3", children: [_jsx("button", { onClick: toggleMobileMenu, className: "lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors", children: _jsx(Menu, { className: "w-5 h-5 text-gray-600" }) }), _jsx("h1", { className: "text-base sm:text-lg font-semibold text-gray-800", children: "Student Portal" })] }), _jsxs("div", { className: "flex items-center space-x-2 sm:space-x-3", children: [_jsx(Bell, { className: "w-5 h-5 text-gray-400 hover:text-gray-600 cursor-pointer" }), _jsx(Settings, { className: "w-5 h-5 text-gray-400 hover:text-gray-600 cursor-pointer" }), _jsx("div", { className: "w-8 h-8 bg-indigo-600 rounded-full flex items-center justify-center cursor-pointer", onClick: () => navigate("/student/profile"), children: _jsx(User, { className: "h-4 w-4 text-white" }) }), _jsxs("button", { onClick: handleLogout, className: "flex items-center space-x-1 px-2 py-1 bg-red-100 text-red-700 rounded-lg hover:bg-red-200", children: [_jsx(LogOut, { className: "h-4 w-4" }), _jsx("span", { className: "text-xs font-medium", children: "Logout" })] })] })] }), _jsx("div", { className: "p-3 sm:p-4 lg:p-5", children: _jsx(Outlet, {}) })] })] }));
};
export default StudentLayout;
