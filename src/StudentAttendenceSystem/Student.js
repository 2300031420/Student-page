import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useEffect } from "react";
import { CheckCircle, XCircle, Clock, HelpCircle, User, Calendar, TrendingUp, Target, Award, ChevronLeft, ChevronRight, BookOpen, Activity } from "lucide-react";
// Utils
const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-US", {
        weekday: "short",
        year: "numeric",
        month: "short",
        day: "numeric",
    });
};
const getStatusColor = (status) => {
    switch (status) {
        case "Present":
            return "text-emerald-600";
        case "Absent":
            return "text-rose-600";
        case "Late":
            return "text-amber-600";
        default:
            return "text-slate-600";
    }
};
const getStatusBg = (status) => {
    switch (status) {
        case "Present":
            return "bg-emerald-50 border-emerald-200";
        case "Absent":
            return "bg-rose-50 border-rose-200";
        case "Late":
            return "bg-amber-50 border-amber-200";
        default:
            return "bg-slate-50 border-slate-200";
    }
};
const getStatusIcon = (status) => {
    switch (status) {
        case "Present":
            return _jsx(CheckCircle, { className: "text-emerald-600 w-5 h-5" });
        case "Absent":
            return _jsx(XCircle, { className: "text-rose-600 w-5 h-5" });
        case "Late":
            return _jsx(Clock, { className: "text-amber-600 w-5 h-5" });
        default:
            return _jsx(HelpCircle, { className: "text-slate-600 w-5 h-5" });
    }
};
const Student = () => {
    const [attendanceRecords, setAttendanceRecords] = useState([]);
    const [loading, setLoading] = useState(true);
    const [studentData, setStudentData] = useState({
        schoolId: "",
        name: "",
        rollNumber: "",
        class: "",
        username: "",
        totalDays: 0,
        presentDays: 0,
        absentDays: 0,
    });
    const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth());
    const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
    const months = [
        "January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"
    ];
    const attendancePercentage = studentData.totalDays > 0
        ? Math.round((studentData.presentDays / studentData.totalDays) * 100)
        : 0;
    const filteredRecords = attendanceRecords.filter(record => {
        const recordDate = new Date(record.date);
        return recordDate.getMonth() === selectedMonth && recordDate.getFullYear() === selectedYear;
    });
    const monthlyStats = {
        present: filteredRecords.filter((r) => r.status === "Present").length,
        absent: filteredRecords.filter((r) => r.status === "Absent").length,
        total: filteredRecords.length,
    };
    const monthlyPercentage = monthlyStats.total > 0
        ? Math.round((monthlyStats.present / monthlyStats.total) * 100)
        : 0;
    const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
    // Fetch attendance from API
    const fetchTodaysAttendance = async (schoolId) => {
        try {
            const token = localStorage.getItem("token");
            const res = await fetch(`${API_BASE_URL}/attendance/today/${schoolId}`, {
                headers: { Authorization: `Bearer ${token}` },
            });
            const data = await res.json();
            console.log("Today's attendance:", data);
        }
        catch (error) {
            console.error("Error fetching today's attendance:", error);
        }
    };
    const syncOfflineLogs = async (logs) => {
        try {
            const token = localStorage.getItem("token");
            const res = await fetch(`${API_BASE_URL}/attendance/sync-logs`, {
                method: 'POST',
                headers: {
                    Authorization: `Bearer ${token}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(logs)
            });
            const data = await res.json();
            console.log("Offline logs synced:", data);
        }
        catch (error) {
            console.error("Error syncing offline logs:", error);
        }
    };
    const fetchAttendance = async () => {
        try {
            const token = localStorage.getItem("token");
            if (!token)
                throw new Error("No token found");
            const res = await fetch(`${API_BASE_URL}/api/attendance/student`, {
                headers: { Authorization: `Bearer ${token}` },
            });
            if (!res.ok)
                throw new Error("Failed to fetch attendance");
            const data = await res.json();
            setStudentData({
                schoolId: data.schoolId,
                name: data.name,
                rollNumber: data.username, // use username as roll number
                class: data.records[0]?.student?.class || "", // get from populated student
                username: data.username,
                totalDays: data.totalDays,
                presentDays: data.presentDays,
                absentDays: data.absentDays,
            });
            setAttendanceRecords((data.records || []).map((r) => ({
                date: r.date,
                status: r.status || "Absent",
                student: {
                    name: r.student?.name || "",
                    rollNumber: r.student?.username || "",
                    class: r.student?.class || "",
                },
            })));
            setLoading(false);
        }
        catch (error) {
            console.error("Error fetching attendance:", error);
            setLoading(false);
        }
    };
    useEffect(() => {
        const init = async () => {
            const offlineLogs = JSON.parse(localStorage.getItem("offlineLogs") || "[]");
            if (offlineLogs.length > 0) {
                await syncOfflineLogs(offlineLogs);
                localStorage.removeItem("offlineLogs");
            }
            await fetchAttendance();
        };
        init();
    }, []);
    const navigateMonth = (direction) => {
        if (direction === 'prev') {
            if (selectedMonth === 0) {
                setSelectedMonth(11);
                setSelectedYear(selectedYear - 1);
            }
            else {
                setSelectedMonth(selectedMonth - 1);
            }
        }
        else {
            if (selectedMonth === 11) {
                setSelectedMonth(0);
                setSelectedYear(selectedYear + 1);
            }
            else {
                setSelectedMonth(selectedMonth + 1);
            }
        }
    };
    const getAttendanceStreak = () => {
        const sortedRecords = [...attendanceRecords]
            .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
        let streak = 0;
        for (const record of sortedRecords) {
            if (record.status === 'Present') {
                streak++;
            }
            else {
                break;
            }
        }
        return streak;
    };
    const getAttendanceGrade = (percentage) => {
        if (percentage >= 95)
            return { grade: 'A+', color: 'text-emerald-600', bg: 'bg-emerald-100' };
        if (percentage >= 90)
            return { grade: 'A', color: 'text-emerald-600', bg: 'bg-emerald-100' };
        if (percentage >= 85)
            return { grade: 'B+', color: 'text-blue-600', bg: 'bg-blue-100' };
        if (percentage >= 80)
            return { grade: 'B', color: 'text-blue-600', bg: 'bg-blue-100' };
        if (percentage >= 75)
            return { grade: 'C+', color: 'text-amber-600', bg: 'bg-amber-100' };
        if (percentage >= 70)
            return { grade: 'C', color: 'text-amber-600', bg: 'bg-amber-100' };
        return { grade: 'D', color: 'text-rose-600', bg: 'bg-rose-100' };
    };
    const attendanceGrade = getAttendanceGrade(attendancePercentage);
    const currentStreak = getAttendanceStreak();
    if (loading) {
        return (_jsx("div", { className: "min-h-screen bg-slate-50 flex items-center justify-center", children: _jsxs("div", { className: "text-center space-y-4", children: [_jsxs("div", { className: "relative", children: [_jsx("div", { className: "w-16 h-16 border-4 border-blue-200 rounded-full animate-spin border-t-blue-600" }), _jsx(User, { className: "w-6 h-6 text-blue-600 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" })] }), _jsxs("div", { children: [_jsx("p", { className: "text-lg font-medium text-slate-700", children: "Loading your attendance" }), _jsx("p", { className: "text-sm text-slate-500", children: "Please wait while we fetch your data..." })] })] }) }));
    }
    return (_jsxs("div", { className: "min-h-screen bg-slate-50", children: [_jsx("div", { className: "bg-white border-b border-slate-200", children: _jsx("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6", children: _jsxs("div", { className: "flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0", children: [_jsxs("div", { className: "flex items-center space-x-4", children: [_jsxs("div", { className: "relative", children: [_jsx("div", { className: "w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center shadow-lg", children: _jsx(User, { className: "w-8 h-8 text-white" }) }), _jsx("div", { className: "absolute -bottom-1 -right-1 w-6 h-6 bg-emerald-500 rounded-full border-2 border-white flex items-center justify-center", children: _jsx(Activity, { className: "w-3 h-3 text-white" }) })] }), _jsxs("div", { children: [_jsx("h1", { className: "text-2xl font-bold text-slate-900", children: studentData.name }), _jsxs("div", { className: "flex items-center space-x-4 text-sm text-slate-600", children: [_jsxs("span", { className: "flex items-center space-x-1", children: [_jsx(BookOpen, { className: "w-4 h-4" }), _jsxs("span", { children: ["ID: ", studentData.schoolId || "Loading..."] })] }), _jsxs("span", { className: "flex items-center space-x-1", children: [_jsx(Target, { className: "w-4 h-4" }), _jsx("span", { children: studentData.class })] })] })] })] }), _jsxs("div", { className: "flex items-center space-x-6", children: [_jsxs("div", { className: "text-center", children: [_jsxs("div", { className: `inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${attendanceGrade.bg} ${attendanceGrade.color}`, children: [_jsx(Award, { className: "w-4 h-4 mr-1" }), "Grade ", attendanceGrade.grade] }), _jsx("p", { className: "text-xs text-slate-500 mt-1", children: "Attendance Grade" })] }), _jsxs("div", { className: "text-center", children: [_jsxs("div", { className: "text-3xl font-bold text-blue-600", children: [attendancePercentage, "%"] }), _jsx("p", { className: "text-xs text-slate-500", children: "Overall Rate" })] })] })] }) }) }), _jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8", children: [_jsxs("div", { className: "grid grid-cols-2 lg:grid-cols-5 gap-4 mb-8", children: [_jsx("div", { className: "bg-white rounded-xl shadow-sm border border-slate-200 p-4 hover:shadow-md transition-shadow", children: _jsxs("div", { className: "flex items-center justify-between", children: [_jsxs("div", { children: [_jsx("p", { className: "text-sm font-medium text-slate-600", children: "Total Days" }), _jsx("p", { className: "text-2xl font-bold text-slate-900", children: studentData.totalDays })] }), _jsx("div", { className: "p-2 bg-blue-50 rounded-lg", children: _jsx(Calendar, { className: "w-5 h-5 text-blue-600" }) })] }) }), _jsx("div", { className: "bg-white rounded-xl shadow-sm border border-slate-200 p-4 hover:shadow-md transition-shadow", children: _jsxs("div", { className: "flex items-center justify-between", children: [_jsxs("div", { children: [_jsx("p", { className: "text-sm font-medium text-slate-600", children: "Present" }), _jsx("p", { className: "text-2xl font-bold text-emerald-600", children: studentData.presentDays })] }), _jsx("div", { className: "p-2 bg-emerald-50 rounded-lg", children: _jsx(CheckCircle, { className: "w-5 h-5 text-emerald-600" }) })] }) }), _jsx("div", { className: "bg-white rounded-xl shadow-sm border border-slate-200 p-4 hover:shadow-md transition-shadow", children: _jsxs("div", { className: "flex items-center justify-between", children: [_jsxs("div", { children: [_jsx("p", { className: "text-sm font-medium text-slate-600", children: "Absent" }), _jsx("p", { className: "text-2xl font-bold text-rose-600", children: studentData.absentDays })] }), _jsx("div", { className: "p-2 bg-rose-50 rounded-lg", children: _jsx(XCircle, { className: "w-5 h-5 text-rose-600" }) })] }) }), _jsx("div", { className: "bg-white rounded-xl shadow-sm border border-slate-200 p-4 hover:shadow-md transition-shadow", children: _jsxs("div", { className: "flex items-center justify-between", children: [_jsxs("div", { children: [_jsx("p", { className: "text-sm font-medium text-slate-600", children: "Streak" }), _jsx("p", { className: "text-2xl font-bold text-amber-600", children: currentStreak })] }), _jsx("div", { className: "p-2 bg-amber-50 rounded-lg", children: _jsx(TrendingUp, { className: "w-5 h-5 text-amber-600" }) })] }) }), _jsx("div", { className: "bg-white rounded-xl shadow-sm border border-slate-200 p-4 hover:shadow-md transition-shadow", children: _jsxs("div", { className: "flex items-center justify-between", children: [_jsxs("div", { children: [_jsx("p", { className: "text-sm font-medium text-slate-600", children: "This Month" }), _jsxs("p", { className: "text-2xl font-bold text-purple-600", children: [monthlyPercentage, "%"] })] }), _jsx("div", { className: "p-2 bg-purple-50 rounded-lg", children: _jsx(Activity, { className: "w-5 h-5 text-purple-600" }) })] }) })] }), _jsxs("div", { className: "bg-white rounded-xl shadow-sm border border-slate-200", children: [_jsx("div", { className: "px-6 py-4 border-b border-slate-200", children: _jsxs("div", { className: "flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0", children: [_jsxs("div", { children: [_jsx("h2", { className: "text-lg font-semibold text-slate-900", children: "Attendance Records" }), _jsx("p", { className: "text-sm text-slate-600", children: "Track your daily attendance and performance" })] }), _jsxs("div", { className: "flex items-center space-x-3", children: [_jsx("button", { onClick: () => navigateMonth('prev'), className: "p-2 hover:bg-slate-100 rounded-lg transition-colors", children: _jsx(ChevronLeft, { className: "w-5 h-5 text-slate-600" }) }), _jsxs("div", { className: "px-4 py-2 bg-slate-50 rounded-lg font-medium text-slate-900 min-w-[140px] text-center", children: [months[selectedMonth], " ", selectedYear] }), _jsx("button", { onClick: () => navigateMonth('next'), className: "p-2 hover:bg-slate-100 rounded-lg transition-colors", children: _jsx(ChevronRight, { className: "w-5 h-5 text-slate-600" }) })] })] }) }), _jsx("div", { className: "p-6", children: filteredRecords.length > 0 ? (_jsx("div", { className: "space-y-3", children: filteredRecords.map((record, index) => {
                                        const recordDate = new Date(record.date);
                                        const isToday = recordDate.toDateString() === new Date().toDateString();
                                        return (_jsxs("div", { className: `flex items-center justify-between p-4 rounded-xl border transition-all hover:shadow-md ${getStatusBg(record.status)} ${isToday ? 'ring-2 ring-blue-200 ring-offset-2' : ''}`, children: [_jsxs("div", { className: "flex items-center space-x-4", children: [_jsx("div", { className: "flex-shrink-0", children: getStatusIcon(record.status) }), _jsxs("div", { children: [_jsxs("p", { className: "font-medium text-slate-900", children: [formatDate(record.date), isToday && (_jsx("span", { className: "ml-2 inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-blue-100 text-blue-800", children: "Today" }))] }), _jsx("p", { className: "text-sm text-slate-600", children: recordDate.toLocaleDateString('en-US', { weekday: 'long' }) })] })] }), _jsx("div", { className: "text-right", children: _jsx("span", { className: `font-semibold ${getStatusColor(record.status)}`, children: record.status }) })] }, index));
                                    }) })) : (_jsxs("div", { className: "text-center py-12", children: [_jsx("div", { className: "w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4", children: _jsx(Calendar, { className: "w-8 h-8 text-slate-400" }) }), _jsx("h3", { className: "text-lg font-medium text-slate-900 mb-2", children: "No Records Found" }), _jsxs("p", { className: "text-slate-600", children: ["No attendance records found for ", months[selectedMonth], " ", selectedYear] })] })) })] })] })] }));
};
export default Student;
