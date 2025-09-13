import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState } from "react";
import { BookOpen, Calendar, Clock, CheckCircle2, AlertCircle, Search, Users, Timer, ChevronDown, BookMarked, GraduationCap } from "lucide-react";
function HomeworkPage() {
    const [homeworks, setHomeworks] = useState([]);
    const [filteredHomeworks, setFilteredHomeworks] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [filterStatus, setFilterStatus] = useState("all");
    const [filterSubject, setFilterSubject] = useState("all");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const API_BASE = import.meta.env.VITE_API_BASE_URL;
    // Fetch assignments from API
    useEffect(() => {
        const fetchAssignments = async () => {
            setLoading(true);
            setError("");
            try {
                const token = localStorage.getItem("token");
                if (!token)
                    throw new Error("No token found");
                const res = await fetch(`${API_BASE}/api/assignments`, {
                    headers: { Authorization: `Bearer ${token}` },
                });
                if (!res.ok)
                    throw new Error("Failed to fetch assignments");
                const data = await res.json();
                const assignments = Array.isArray(data) ? data : data.data || [];
                setHomeworks(assignments);
            }
            catch (err) {
                console.error("Error fetching assignments:", err);
                setError(err.message);
            }
            finally {
                setLoading(false);
            }
        };
        fetchAssignments();
    }, []);
    // Filter logic
    useEffect(() => {
        const filtered = homeworks.filter((hw) => (filterStatus === "all" || hw.status === filterStatus) &&
            (filterSubject === "all" || hw.subject === filterSubject) &&
            hw.title.toLowerCase().includes(searchTerm.toLowerCase()));
        setFilteredHomeworks(filtered);
    }, [homeworks, filterStatus, filterSubject, searchTerm]);
    const markAsComplete = async (id) => {
        try {
            const token = localStorage.getItem("token");
            const res = await fetch(`${API_BASE}/api/assignments/${id}`, {
                method: 'PUT',
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ status: "completed" })
            });
            if (!res.ok)
                throw new Error("Failed to update assignment");
            const updatedHomework = await res.json();
            setHomeworks((prev) => prev.map((hw) => (hw._id === id ? updatedHomework : hw)));
        }
        catch (err) {
            console.error("Error updating assignment:", err);
        }
    };
    const getDaysUntilDue = (dueDate) => {
        const due = new Date(dueDate);
        const today = new Date();
        const diffTime = due.getTime() - today.getTime();
        return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    };
    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric'
        });
    };
    const getPriorityColor = (priority) => {
        switch (priority) {
            case "high":
                return "border-l-red-500 bg-gradient-to-r from-red-50 to-red-25";
            case "medium":
                return "border-l-amber-500 bg-gradient-to-r from-amber-50 to-amber-25";
            case "low":
                return "border-l-emerald-500 bg-gradient-to-r from-emerald-50 to-emerald-25";
            default:
                return "border-l-gray-500 bg-gradient-to-r from-gray-50 to-gray-25";
        }
    };
    const getPriorityBadge = (priority) => {
        const config = {
            high: { bg: "bg-red-100", text: "text-red-700", border: "border-red-200", icon: "🔥" },
            medium: { bg: "bg-amber-100", text: "text-amber-700", border: "border-amber-200", icon: "⚡" },
            low: { bg: "bg-emerald-100", text: "text-emerald-700", border: "border-emerald-200", icon: "🍃" }
        };
        const style = config[priority] || config.low;
        return (_jsxs("span", { className: `inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium border ${style.bg} ${style.text} ${style.border}`, children: [_jsx("span", { children: style.icon }), priority.toUpperCase()] }));
    };
    const getStatusIcon = (status, daysUntilDue) => {
        switch (status) {
            case "completed":
                return (_jsxs("div", { className: "flex items-center gap-2 text-emerald-600", children: [_jsx(CheckCircle2, { className: "h-5 w-5" }), _jsx("span", { className: "text-sm font-medium", children: "Completed" })] }));
            case "overdue":
                return (_jsxs("div", { className: "flex items-center gap-2 text-red-600", children: [_jsx(AlertCircle, { className: "h-5 w-5" }), _jsx("span", { className: "text-sm font-medium", children: "Overdue" })] }));
            default:
                return (_jsxs("div", { className: `flex items-center gap-2 ${daysUntilDue <= 1 ? 'text-orange-600' : 'text-blue-600'}`, children: [_jsx(Clock, { className: "h-5 w-5" }), _jsx("span", { className: "text-sm font-medium", children: daysUntilDue <= 0 ? 'Due Today' : daysUntilDue === 1 ? 'Due Tomorrow' : `${daysUntilDue} days left` })] }));
        }
    };
    const getSubjectIcon = (subject) => {
        const icons = {
            'Mathematics': '📐',
            'Science': '🔬',
            'English': '📚',
            'History': '🏛️',
            'Art': '🎨',
            'Physics': '⚛️',
            'Chemistry': '🧪',
            'Biology': '🧬',
            'Geography': '🌍',
            'Computer Science': '💻',
            'Literature': '📖',
            'Philosophy': '🤔'
        };
        return icons[subject] || '📝';
    };
    const uniqueSubjects = ["all", ...new Set(homeworks.map((hw) => hw.subject))];
    const getStats = () => {
        const total = homeworks.length;
        const completed = homeworks.filter(hw => hw.status === 'completed').length;
        const pending = homeworks.filter(hw => hw.status === 'pending').length;
        const overdue = homeworks.filter(hw => hw.status === 'overdue').length;
        return { total, completed, pending, overdue };
    };
    const stats = getStats();
    if (loading) {
        return (_jsx("div", { className: "min-h-screen bg-gradient-to-br from-indigo-50 via-white to-cyan-50 flex items-center justify-center", children: _jsxs("div", { className: "text-center space-y-4", children: [_jsx("div", { className: "animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto" }), _jsx("p", { className: "text-lg text-gray-600", children: "Loading your assignments..." })] }) }));
    }
    return (_jsxs("div", { className: "min-h-screen bg-gradient-to-br from-indigo-50 via-white to-cyan-50", children: [_jsx("div", { className: "bg-white/80 backdrop-blur-sm shadow-lg border-b border-white/20 sticky top-0 z-10", children: _jsxs("div", { className: "max-w-7xl mx-auto px-6 py-6", children: [_jsx("div", { className: "flex items-center justify-between mb-6", children: _jsxs("div", { className: "flex items-center gap-3", children: [_jsx("div", { className: "p-3 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl text-white", children: _jsx(GraduationCap, { className: "h-8 w-8" }) }), _jsxs("div", { children: [_jsx("h1", { className: "text-3xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent", children: "My Homework" }), _jsx("p", { className: "text-gray-600", children: "Stay organized and never miss a deadline" })] })] }) }), _jsxs("div", { className: "grid grid-cols-1 md:grid-cols-4 gap-4 mb-6", children: [_jsx("div", { className: "bg-white/60 backdrop-blur-sm rounded-xl p-4 border border-white/20 shadow-sm", children: _jsxs("div", { className: "flex items-center gap-3", children: [_jsx("div", { className: "p-2 bg-blue-100 rounded-lg", children: _jsx(BookMarked, { className: "h-5 w-5 text-blue-600" }) }), _jsxs("div", { children: [_jsx("p", { className: "text-sm text-gray-600", children: "Total" }), _jsx("p", { className: "text-2xl font-bold text-gray-900", children: stats.total })] })] }) }), _jsx("div", { className: "bg-white/60 backdrop-blur-sm rounded-xl p-4 border border-white/20 shadow-sm", children: _jsxs("div", { className: "flex items-center gap-3", children: [_jsx("div", { className: "p-2 bg-orange-100 rounded-lg", children: _jsx(Clock, { className: "h-5 w-5 text-orange-600" }) }), _jsxs("div", { children: [_jsx("p", { className: "text-sm text-gray-600", children: "Pending" }), _jsx("p", { className: "text-2xl font-bold text-gray-900", children: stats.pending })] })] }) }), _jsx("div", { className: "bg-white/60 backdrop-blur-sm rounded-xl p-4 border border-white/20 shadow-sm", children: _jsxs("div", { className: "flex items-center gap-3", children: [_jsx("div", { className: "p-2 bg-emerald-100 rounded-lg", children: _jsx(CheckCircle2, { className: "h-5 w-5 text-emerald-600" }) }), _jsxs("div", { children: [_jsx("p", { className: "text-sm text-gray-600", children: "Completed" }), _jsx("p", { className: "text-2xl font-bold text-gray-900", children: stats.completed })] })] }) }), _jsx("div", { className: "bg-white/60 backdrop-blur-sm rounded-xl p-4 border border-white/20 shadow-sm", children: _jsxs("div", { className: "flex items-center gap-3", children: [_jsx("div", { className: "p-2 bg-red-100 rounded-lg", children: _jsx(AlertCircle, { className: "h-5 w-5 text-red-600" }) }), _jsxs("div", { children: [_jsx("p", { className: "text-sm text-gray-600", children: "Overdue" }), _jsx("p", { className: "text-2xl font-bold text-gray-900", children: stats.overdue })] })] }) })] }), _jsxs("div", { className: "flex flex-col md:flex-row gap-4", children: [_jsxs("div", { className: "relative flex-1", children: [_jsx(Search, { className: "absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" }), _jsx("input", { type: "text", placeholder: "Search assignments...", className: "w-full pl-10 pr-4 py-3 bg-white/60 backdrop-blur-sm border border-white/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200", value: searchTerm, onChange: (e) => setSearchTerm(e.target.value) })] }), _jsxs("div", { className: "flex gap-3", children: [_jsxs("div", { className: "relative", children: [_jsxs("select", { value: filterStatus, onChange: (e) => setFilterStatus(e.target.value), className: "appearance-none bg-white/60 backdrop-blur-sm border border-white/20 rounded-xl px-4 py-3 pr-8 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200 cursor-pointer", children: [_jsx("option", { value: "all", children: "All Status" }), _jsx("option", { value: "pending", children: "Pending" }), _jsx("option", { value: "completed", children: "Completed" }), _jsx("option", { value: "overdue", children: "Overdue" })] }), _jsx(ChevronDown, { className: "absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5 pointer-events-none" })] }), _jsxs("div", { className: "relative", children: [_jsx("select", { value: filterSubject, onChange: (e) => setFilterSubject(e.target.value), className: "appearance-none bg-white/60 backdrop-blur-sm border border-white/20 rounded-xl px-4 py-3 pr-8 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200 cursor-pointer", children: uniqueSubjects.map((subj) => (_jsx("option", { value: subj, children: subj === 'all' ? 'All Subjects' : subj }, subj))) }), _jsx(ChevronDown, { className: "absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5 pointer-events-none" })] })] })] })] }) }), _jsxs("div", { className: "max-w-7xl mx-auto px-6 py-8", children: [error && (_jsxs("div", { className: "bg-red-50 border border-red-200 rounded-xl p-4 mb-6 flex items-center gap-3", children: [_jsx(AlertCircle, { className: "h-5 w-5 text-red-500 flex-shrink-0" }), _jsx("p", { className: "text-red-700", children: error })] })), filteredHomeworks.length === 0 ? (_jsxs("div", { className: "text-center py-12", children: [_jsx("div", { className: "p-4 bg-gray-100 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center", children: _jsx(BookOpen, { className: "h-8 w-8 text-gray-400" }) }), _jsx("h3", { className: "text-xl font-medium text-gray-900 mb-2", children: "No assignments found" }), _jsx("p", { className: "text-gray-600", children: "Try adjusting your search or filters" })] })) : (_jsx("div", { className: "space-y-4", children: filteredHomeworks.map((hw) => {
                            const daysUntilDue = getDaysUntilDue(hw.dueDate);
                            return (_jsx("div", { className: `bg-white/70 backdrop-blur-sm rounded-xl border-l-4 ${getPriorityColor(hw.priority)} border-t border-r border-b border-white/20 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02] group`, children: _jsx("div", { className: "p-6", children: _jsxs("div", { className: "flex items-start justify-between gap-4", children: [_jsxs("div", { className: "flex-1 min-w-0", children: [_jsxs("div", { className: "flex items-start justify-between mb-3", children: [_jsxs("div", { className: "flex items-center gap-3", children: [_jsx("span", { className: "text-2xl", children: getSubjectIcon(hw.subject) }), _jsxs("div", { children: [_jsx("h3", { className: "text-xl font-bold text-gray-900 group-hover:text-indigo-600 transition-colors duration-200", children: hw.title }), _jsxs("p", { className: "text-sm text-gray-600 flex items-center gap-2", children: [_jsx(BookOpen, { className: "h-4 w-4" }), hw.subject] })] })] }), getPriorityBadge(hw.priority)] }), _jsx("p", { className: "text-gray-700 mb-4 leading-relaxed", children: hw.description }), _jsxs("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-4 text-sm", children: [_jsxs("div", { className: "flex items-center gap-2 text-gray-600", children: [_jsx(Calendar, { className: "h-4 w-4 text-indigo-500" }), _jsxs("span", { children: ["Due: ", formatDate(hw.dueDate)] })] }), _jsxs("div", { className: "flex items-center gap-2 text-gray-600", children: [_jsx(Timer, { className: "h-4 w-4 text-indigo-500" }), _jsxs("span", { children: ["Est. ", hw.estimatedTime] })] }), _jsxs("div", { className: "flex items-center gap-2 text-gray-600", children: [_jsx(Users, { className: "h-4 w-4 text-indigo-500" }), _jsxs("span", { children: ["Assigned by: ", hw.assignedBy] })] })] })] }), _jsxs("div", { className: "flex flex-col items-end gap-3", children: [getStatusIcon(hw.status, daysUntilDue), hw.status !== "completed" && (_jsxs("button", { onClick: () => markAsComplete(hw._id), className: "flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-lg hover:from-emerald-600 hover:to-teal-700 transition-all duration-200 shadow-md hover:shadow-lg transform hover:scale-105", children: [_jsx(CheckCircle2, { className: "h-4 w-4" }), "Mark Complete"] }))] })] }) }) }, hw._id));
                        }) }))] })] }));
}
export default HomeworkPage;
