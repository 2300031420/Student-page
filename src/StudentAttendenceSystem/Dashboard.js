import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useEffect } from "react";
import { Users, FileText, Award, Target, Calendar, Bell, TrendingUp, Clock, BookOpen, ChevronRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
const Dashboard = () => {
    const [currentTime, setCurrentTime] = useState(new Date());
    const [dashboardData, setDashboardData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const API_BASE = import.meta.env.VITE_API_BASE_URL;
    const navigate = useNavigate();
    // Update clock every minute
    useEffect(() => {
        const timer = setInterval(() => setCurrentTime(new Date()), 60000);
        return () => clearInterval(timer);
    }, []);
    // Fetch dashboard data
    useEffect(() => {
        const fetchDashboard = async () => {
            setLoading(true);
            setError("");
            try {
                const token = localStorage.getItem("token");
                if (!token)
                    throw new Error("No token found");
                const res = await axios.get(`${API_BASE}/api/portal/dashboard`, {
                    headers: { Authorization: `Bearer ${token}` },
                });
                console.log("Dashboard API response:", res.data);
                // Ensure assignments object exists and has defaults
                const data = {
                    ...res.data,
                    assignments: {
                        completed: res.data.assignments?.completed ?? 0,
                        pending: res.data.assignments?.pending ?? 0,
                        total: res.data.assignments?.total ?? 0,
                        avgGrade: res.data.assignments?.avgGrade ?? 0,
                    },
                };
                setDashboardData(data);
            }
            catch (err) {
                console.error("Failed to fetch dashboard data:", err);
                setError(err?.response?.data?.message || err.message || "Unknown error");
            }
            finally {
                setLoading(false);
            }
        };
        fetchDashboard();
    }, [API_BASE]);
    const getGreeting = () => {
        const hour = currentTime.getHours();
        if (hour < 12)
            return "Good Morning";
        if (hour < 17)
            return "Good Afternoon";
        return "Good Evening";
    };
    const handleLogout = () => {
        localStorage.clear();
        sessionStorage.clear();
        navigate("/");
    };
    const getAttendanceColor = (percentage) => {
        if (percentage >= 85)
            return "text-emerald-600 bg-emerald-50";
        if (percentage >= 75)
            return "text-amber-600 bg-amber-50";
        return "text-red-600 bg-red-50";
    };
    const getGradeColor = (grade) => {
        if (grade >= 90)
            return "text-emerald-600 bg-emerald-50";
        if (grade >= 80)
            return "text-blue-600 bg-blue-50";
        if (grade >= 70)
            return "text-amber-600 bg-amber-50";
        return "text-red-600 bg-red-50";
    };
    if (loading) {
        return (_jsx("div", { className: "min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 flex items-center justify-center", children: _jsxs("div", { className: "text-center", children: [_jsx("div", { className: "w-16 h-16 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mx-auto mb-4" }), _jsx("p", { className: "text-slate-600 text-lg font-medium", children: "Loading your dashboard..." })] }) }));
    }
    if (error) {
        return (_jsx("div", { className: "min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 flex items-center justify-center", children: _jsxs("div", { className: "text-center bg-white p-8 rounded-2xl shadow-xl", children: [_jsx("div", { className: "w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4", children: _jsx("span", { className: "text-red-600 text-2xl", children: "\u26A0" }) }), _jsx("p", { className: "text-red-600 text-lg font-medium", children: error })] }) }));
    }
    if (!dashboardData) {
        return (_jsx("div", { className: "min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 flex items-center justify-center", children: _jsx("div", { className: "text-center bg-white p-8 rounded-2xl shadow-xl", children: _jsx("p", { className: "text-slate-600 text-lg", children: "No data available" }) }) }));
    }
    const { studentInfo, attendance, assignments } = dashboardData;
    return (_jsxs("div", {
        className: "min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100", children: [_jsxs("div", {
            className: "relative overflow-hidden", children: [_jsx("div", { className: "absolute inset-0 bg-gradient-to-r from-blue-600/10 via-indigo-600/10 to-purple-600/10" }), _jsxs("div", {
                className: "relative max-w-7xl mx-auto px-6 py-8", children: [_jsxs("div", {
                    className: "flex justify-between items-start mb-2", children: [_jsx("div", { children: _jsxs("div", { className: "flex items-center gap-3 mb-3", children: [_jsx("div", { className: "w-12 h-12 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-xl flex items-center justify-center shadow-lg", children: _jsx(BookOpen, { className: "w-6 h-6 text-white" }) }), _jsxs("div", { children: [_jsxs("h1", { className: "text-4xl font-bold bg-gradient-to-r from-slate-800 via-slate-700 to-slate-600 bg-clip-text text-transparent", children: [getGreeting(), ", ", studentInfo.name] }), _jsxs("p", { className: "text-slate-600 font-medium flex items-center gap-2", children: [_jsx("span", { className: "w-2 h-2 bg-green-500 rounded-full animate-pulse" }), "Student ID: ", studentInfo.studentId] })] })] }) }), _jsx("div", {
                        className: "text-right", children: _jsxs("div", {
                            className: "bg-white/70 backdrop-blur-sm rounded-xl px-4 py-3 shadow-lg border border-white/20", children: [_jsxs("div", {
                                className: "flex items-center gap-2 text-slate-700", children: [_jsx(Clock, { className: "w-4 h-4" }), _jsx("span", {
                                    className: "font-semibold", children: currentTime.toLocaleTimeString([], {
                                        hour: '2-digit',
                                        minute: '2-digit'
                                    })
                                })]
                            }), _jsx("p", {
                                className: "text-sm text-slate-600 mt-1", children: currentTime.toLocaleDateString([], {
                                    weekday: 'long',
                                    month: 'short',
                                    day: 'numeric'
                                })
                            })]
                        })
                    })]
                }), _jsx("p", { className: "text-lg text-slate-600 max-w-2xl", children: "Here's your comprehensive academic overview. Stay on track with your goals and achievements." })]
            })]
        }), _jsxs("div", {
            className: "max-w-7xl mx-auto px-6 pb-12", children: [_jsxs("div", {
                className: "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-8", children: [_jsxs("div", { className: "group bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-white/50 p-6 hover:shadow-2xl hover:bg-white transition-all duration-300 hover:-translate-y-1", children: [_jsxs("div", { className: "flex justify-between items-start mb-4", children: [_jsxs("div", { className: "flex-1", children: [_jsxs("div", { className: "flex items-center gap-2 mb-2", children: [_jsx("div", { className: "w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl flex items-center justify-center shadow-lg", children: _jsx(Users, { className: "w-5 h-5 text-white" }) }), _jsx("span", { className: "text-slate-600 font-semibold", children: "Overall Attendance" })] }), _jsxs("div", { className: `inline-flex items-center px-3 py-1 rounded-full text-sm font-bold ${getAttendanceColor(attendance.attendancePercentage)}`, children: [attendance.attendancePercentage, "%"] })] }), _jsx("div", { className: "text-right", children: _jsxs("div", { className: "w-16 h-16 relative", children: [_jsxs("svg", { className: "w-16 h-16 transform -rotate-90", viewBox: "0 0 36 36", children: [_jsx("path", { d: "M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831", fill: "none", stroke: "#e5e7eb", strokeWidth: "2" }), _jsx("path", { d: "M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831", fill: "none", stroke: attendance.attendancePercentage >= 85 ? "#10b981" : attendance.attendancePercentage >= 75 ? "#f59e0b" : "#ef4444", strokeWidth: "2", strokeDasharray: `${attendance.attendancePercentage}, 100`, className: "transition-all duration-1000 ease-out" })] }), _jsx("div", { className: "absolute inset-0 flex items-center justify-center", children: _jsxs("span", { className: "text-xs font-bold text-slate-700", children: [attendance.attendancePercentage, "%"] }) })] }) })] }), _jsxs("div", { className: "bg-slate-50 rounded-xl p-3", children: [_jsxs("div", { className: "flex justify-between text-sm", children: [_jsx("span", { className: "text-slate-600", children: "Present" }), _jsxs("span", { className: "font-semibold text-emerald-600", children: [attendance.presentDays, " days"] })] }), _jsxs("div", { className: "flex justify-between text-sm mt-1", children: [_jsx("span", { className: "text-slate-600", children: "Total" }), _jsxs("span", { className: "font-semibold", children: [attendance.totalDays, " days"] })] })] })] }), _jsxs("div", { className: "group bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-white/50 p-6 hover:shadow-2xl hover:bg-white transition-all duration-300 hover:-translate-y-1", children: [_jsxs("div", { className: "flex justify-between items-start mb-4", children: [_jsxs("div", { className: "flex-1", children: [_jsxs("div", { className: "flex items-center gap-2 mb-2", children: [_jsx("div", { className: "w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg", children: _jsx(FileText, { className: "w-5 h-5 text-white" }) }), _jsx("span", { className: "text-slate-600 font-semibold", children: "Assignments" })] }), _jsxs("div", { className: "text-3xl font-bold text-blue-600 mb-1", children: [assignments.completed, _jsxs("span", { className: "text-slate-400 text-xl", children: ["/", assignments.total] })] })] }), _jsxs("div", { className: "text-right", children: [_jsx(TrendingUp, { className: "w-8 h-8 text-blue-500 mb-2" }), _jsxs("div", { className: "text-sm text-slate-600", children: [Math.round((assignments.completed / assignments.total) * 100), "% Complete"] })] })] }), _jsxs("div", { className: "space-y-2", children: [_jsx("div", { className: "bg-blue-50 rounded-lg p-3", children: _jsxs("div", { className: "flex justify-between items-center", children: [_jsx("span", { className: "text-blue-700 font-medium text-sm", children: "Completed" }), _jsx("span", { className: "text-blue-800 font-bold", children: assignments.completed })] }) }), assignments.pending > 0 && (_jsx("div", { className: "bg-amber-50 rounded-lg p-3", children: _jsxs("div", { className: "flex justify-between items-center", children: [_jsx("span", { className: "text-amber-700 font-medium text-sm", children: "Pending" }), _jsx("span", { className: "text-amber-800 font-bold", children: assignments.pending })] }) }))] })] }), _jsxs("div", {
                    className: "group bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-white/50 p-6 hover:shadow-2xl hover:bg-white transition-all duration-300 hover:-translate-y-1", children: [_jsxs("div", {
                        className: "flex justify-between items-start mb-4", children: [_jsxs("div", { className: "flex-1", children: [_jsxs("div", { className: "flex items-center gap-2 mb-2", children: [_jsx("div", { className: "w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl flex items-center justify-center shadow-lg", children: _jsx(Award, { className: "w-5 h-5 text-white" }) }), _jsx("span", { className: "text-slate-600 font-semibold", children: "Average Grade" })] }), _jsxs("div", { className: `inline-flex items-center px-4 py-2 rounded-xl text-2xl font-bold ${getGradeColor(assignments.avgGrade)}`, children: [assignments.avgGrade, "%"] })] }), _jsxs("div", {
                            className: "text-right", children: [_jsx("div", {
                                className: "w-16 h-2 bg-slate-200 rounded-full overflow-hidden mb-2", children: _jsx("div", {
                                    className: `h-full transition-all duration-1000 ease-out ${assignments.avgGrade >= 90 ? "bg-emerald-500" :
                                        assignments.avgGrade >= 80 ? "bg-blue-500" :
                                            assignments.avgGrade >= 70 ? "bg-amber-500" : "bg-red-500"}`, style: { width: `${assignments.avgGrade}%` }
                                })
                            }), _jsx("div", {
                                className: "text-xs text-slate-600", children: assignments.avgGrade >= 90 ? "Excellent" :
                                    assignments.avgGrade >= 80 ? "Good" :
                                        assignments.avgGrade >= 70 ? "Average" : "Needs Improvement"
                            })]
                        })]
                    }), _jsx("div", { className: "bg-purple-50 rounded-xl p-3", children: _jsxs("div", { className: "text-center", children: [_jsx("div", { className: "text-purple-800 font-semibold text-sm", children: "Performance Trend" }), _jsxs("div", { className: "flex items-center justify-center gap-1 mt-1", children: [_jsx("span", { className: "text-purple-600 text-lg", children: "\uD83D\uDCC8" }), _jsx("span", { className: "text-purple-700 font-bold", children: "Improving" })] })] }) })]
                }), _jsxs("div", { className: "group bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-white/50 p-6 hover:shadow-2xl hover:bg-white transition-all duration-300 hover:-translate-y-1", children: [_jsxs("div", { className: "flex justify-between items-start mb-4", children: [_jsxs("div", { className: "flex-1", children: [_jsxs("div", { className: "flex items-center gap-2 mb-2", children: [_jsx("div", { className: "w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg", children: _jsx(Target, { className: "w-5 h-5 text-white" }) }), _jsx("span", { className: "text-slate-600 font-semibold", children: "This Week" })] }), _jsxs("div", { className: `inline-flex items-center px-3 py-1 rounded-full text-lg font-bold ${getAttendanceColor(attendance.thisWeekPercentage)}`, children: [attendance.thisWeekPercentage, "%"] })] }), _jsxs("div", { className: "text-right", children: [_jsx(Calendar, { className: "w-8 h-8 text-indigo-500 mb-2" }), _jsx("div", { className: "text-sm text-slate-600", children: "Weekly Goal" })] })] }), _jsxs("div", { className: "bg-indigo-50 rounded-xl p-3", children: [_jsxs("div", { className: "flex justify-between text-sm mb-2", children: [_jsx("span", { className: "text-indigo-700", children: "This Week" }), _jsxs("span", { className: "font-bold text-indigo-800", children: [attendance.thisWeek, "/", attendance.thisWeekTotal] })] }), _jsx("div", { className: "w-full bg-indigo-200 rounded-full h-2", children: _jsx("div", { className: "bg-gradient-to-r from-indigo-500 to-purple-600 h-2 rounded-full transition-all duration-1000 ease-out", style: { width: `${(attendance.thisWeek / attendance.thisWeekTotal) * 100}%` } }) })] })] })]
            }), _jsxs("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-6 mb-8", children: [_jsxs("div", { className: "bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl p-6 text-white shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 cursor-pointer", children: [_jsxs("div", { className: "flex items-center justify-between mb-4", children: [_jsx("h3", { className: "text-lg font-semibold", children: "Quick Actions" }), _jsx(ChevronRight, { className: "w-5 h-5 opacity-70" })] }), _jsx("p", { className: "opacity-90 text-sm mb-4", children: "Access frequently used features" }), _jsxs("div", { className: "flex gap-2", children: [_jsx("span", { className: "bg-white/20 px-3 py-1 rounded-full text-xs", children: "Attendance" }), _jsx("span", { className: "bg-white/20 px-3 py-1 rounded-full text-xs", children: "Assignments" })] })] }), _jsxs("div", { className: "bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl p-6 text-white shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 cursor-pointer", children: [_jsxs("div", { className: "flex items-center justify-between mb-4", children: [_jsx("h3", { className: "text-lg font-semibold", children: "Notifications" }), _jsx(Bell, { className: "w-5 h-5" })] }), _jsx("p", { className: "opacity-90 text-sm mb-4", children: "Stay updated with latest announcements" }), _jsx("div", { className: "bg-white/20 rounded-lg p-2", children: _jsx("span", { className: "text-xs opacity-90", children: "2 new updates available" }) })] }), _jsxs("div", { className: "bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl p-6 text-white shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 cursor-pointer", children: [_jsxs("div", { className: "flex items-center justify-between mb-4", children: [_jsx("h3", { className: "text-lg font-semibold", children: "Performance" }), _jsx(TrendingUp, { className: "w-5 h-5" })] }), _jsx("p", { className: "opacity-90 text-sm mb-4", children: "Track your academic progress" }), _jsxs("div", { className: "flex items-center gap-2", children: [_jsx("span", { className: "text-2xl", children: "\uD83D\uDCCA" }), _jsx("span", { className: "text-sm opacity-90", children: "View detailed analytics" })] })] })] })]
        })]
    }));
};
export default Dashboard;
