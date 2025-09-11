import React, { useEffect, useState } from "react";
import {
  BookOpen,
  Calendar,
  Clock,
  CheckCircle2,
  AlertCircle,
  Search,
  Filter,
  Users,
  Timer,
  Star,
  ChevronDown,
  Plus,
  BookMarked,
  GraduationCap,
  Target
} from "lucide-react";

interface Homework {
  _id: string;
  title: string;
  description: string;
  dueDate: string;
  subject: string;
  priority: "high" | "medium" | "low";
  status: "pending" | "completed" | "overdue";
  estimatedTime: string;
  assignedBy: string;
}

function HomeworkPage() {
  const [homeworks, setHomeworks] = useState<Homework[]>([]);
  const [filteredHomeworks, setFilteredHomeworks] = useState<Homework[]>([]);
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [filterSubject, setFilterSubject] = useState<string>("all");
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");
  const API_BASE =  import.meta.env.VITE_API_BASE_URL;
  // Fetch assignments from API
  useEffect(() => {
    const fetchAssignments = async () => {
      setLoading(true);
      setError("");
      try {
        const token = localStorage.getItem("token");
        if (!token) throw new Error("No token found");

        const res = await fetch(`${API_BASE}/api/assignments`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (!res.ok) throw new Error("Failed to fetch assignments");
        
        const data = await res.json();
        
        if (Array.isArray(data)) {
          setHomeworks(data);
        } else {
          setHomeworks([data]);
        }
      } catch (err: any) {
        console.error("Error fetching assignments:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchAssignments();
  }, []);

  // Filter logic
  useEffect(() => {
    const filtered = homeworks.filter(
      (hw) =>
        (filterStatus === "all" || hw.status === filterStatus) &&
        (filterSubject === "all" || hw.subject === filterSubject) &&
        hw.title.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredHomeworks(filtered);
  }, [homeworks, filterStatus, filterSubject, searchTerm]);

  const markAsComplete = async (id: string) => {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(
        `${API_BASE}/api/assignments/${id}`,
        {
          method: 'PUT',
          headers: { 
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ status: "completed" })
        }
      );
      
      if (!res.ok) throw new Error("Failed to update assignment");
      
      const updatedHomework = await res.json();
      setHomeworks((prev) =>
        prev.map((hw) => (hw._id === id ? updatedHomework : hw))
      );
    } catch (err) {
      console.error("Error updating assignment:", err);
    }
  };

  const getDaysUntilDue = (dueDate: string) => {
    const due = new Date(dueDate);
    const today = new Date();
    const diffTime = due.getTime() - today.getTime();
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const getPriorityColor = (priority: string) => {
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

  const getPriorityBadge = (priority: string) => {
    const config = {
      high: { bg: "bg-red-100", text: "text-red-700", border: "border-red-200", icon: "🔥" },
      medium: { bg: "bg-amber-100", text: "text-amber-700", border: "border-amber-200", icon: "⚡" },
      low: { bg: "bg-emerald-100", text: "text-emerald-700", border: "border-emerald-200", icon: "🍃" }
    };
    const style = config[priority as keyof typeof config] || config.low;
    
    return (
      <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium border ${style.bg} ${style.text} ${style.border}`}>
        <span>{style.icon}</span>
        {priority.toUpperCase()}
      </span>
    );
  };

  const getStatusIcon = (status: string, daysUntilDue: number) => {
    switch (status) {
      case "completed":
        return (
          <div className="flex items-center gap-2 text-emerald-600">
            <CheckCircle2 className="h-5 w-5" />
            <span className="text-sm font-medium">Completed</span>
          </div>
        );
      case "overdue":
        return (
          <div className="flex items-center gap-2 text-red-600">
            <AlertCircle className="h-5 w-5" />
            <span className="text-sm font-medium">Overdue</span>
          </div>
        );
      default:
        return (
          <div className={`flex items-center gap-2 ${daysUntilDue <= 1 ? 'text-orange-600' : 'text-blue-600'}`}>
            <Clock className="h-5 w-5" />
            <span className="text-sm font-medium">
              {daysUntilDue <= 0 ? 'Due Today' : daysUntilDue === 1 ? 'Due Tomorrow' : `${daysUntilDue} days left`}
            </span>
          </div>
        );
    }
  };

  const getSubjectIcon = (subject: string) => {
    const icons: Record<string, any> = {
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
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-cyan-50 flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto"></div>
          <p className="text-lg text-gray-600">Loading your assignments...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-cyan-50">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm shadow-lg border-b border-white/20 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl text-white">
                <GraduationCap className="h-8 w-8" />
              </div>
              <div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  My Homework
                </h1>
                <p className="text-gray-600">Stay organized and never miss a deadline</p>
              </div>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <div className="bg-white/60 backdrop-blur-sm rounded-xl p-4 border border-white/20 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <BookMarked className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Total</p>
                  <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
                </div>
              </div>
            </div>
            <div className="bg-white/60 backdrop-blur-sm rounded-xl p-4 border border-white/20 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-orange-100 rounded-lg">
                  <Clock className="h-5 w-5 text-orange-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Pending</p>
                  <p className="text-2xl font-bold text-gray-900">{stats.pending}</p>
                </div>
              </div>
            </div>
            <div className="bg-white/60 backdrop-blur-sm rounded-xl p-4 border border-white/20 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-emerald-100 rounded-lg">
                  <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Completed</p>
                  <p className="text-2xl font-bold text-gray-900">{stats.completed}</p>
                </div>
              </div>
            </div>
            <div className="bg-white/60 backdrop-blur-sm rounded-xl p-4 border border-white/20 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-red-100 rounded-lg">
                  <AlertCircle className="h-5 w-5 text-red-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Overdue</p>
                  <p className="text-2xl font-bold text-gray-900">{stats.overdue}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Filters */}
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Search assignments..."
                className="w-full pl-10 pr-4 py-3 bg-white/60 backdrop-blur-sm border border-white/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="flex gap-3">
              <div className="relative">
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="appearance-none bg-white/60 backdrop-blur-sm border border-white/20 rounded-xl px-4 py-3 pr-8 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200 cursor-pointer"
                >
                  <option value="all">All Status</option>
                  <option value="pending">Pending</option>
                  <option value="completed">Completed</option>
                  <option value="overdue">Overdue</option>
                </select>
                <ChevronDown className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5 pointer-events-none" />
              </div>
              <div className="relative">
                <select
                  value={filterSubject}
                  onChange={(e) => setFilterSubject(e.target.value)}
                  className="appearance-none bg-white/60 backdrop-blur-sm border border-white/20 rounded-xl px-4 py-3 pr-8 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200 cursor-pointer"
                >
                  {uniqueSubjects.map((subj) => (
                    <option key={subj} value={subj}>
                      {subj === 'all' ? 'All Subjects' : subj}
                    </option>
                  ))}
                </select>
                <ChevronDown className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5 pointer-events-none" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-6 flex items-center gap-3">
            <AlertCircle className="h-5 w-5 text-red-500 flex-shrink-0" />
            <p className="text-red-700">{error}</p>
          </div>
        )}

        {filteredHomeworks.length === 0 ? (
          <div className="text-center py-12">
            <div className="p-4 bg-gray-100 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
              <BookOpen className="h-8 w-8 text-gray-400" />
            </div>
            <h3 className="text-xl font-medium text-gray-900 mb-2">No assignments found</h3>
            <p className="text-gray-600">Try adjusting your search or filters</p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredHomeworks.map((hw) => {
              const daysUntilDue = getDaysUntilDue(hw.dueDate);
              
              return (
                <div
                  key={hw._id}
                  className={`bg-white/70 backdrop-blur-sm rounded-xl border-l-4 ${getPriorityColor(hw.priority)} border-t border-r border-b border-white/20 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02] group`}
                >
                  <div className="p-6">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1 min-w-0">
                        {/* Header */}
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex items-center gap-3">
                            <span className="text-2xl">{getSubjectIcon(hw.subject)}</span>
                            <div>
                              <h3 className="text-xl font-bold text-gray-900 group-hover:text-indigo-600 transition-colors duration-200">
                                {hw.title}
                              </h3>
                              <p className="text-sm text-gray-600 flex items-center gap-2">
                                <BookOpen className="h-4 w-4" />
                                {hw.subject}
                              </p>
                            </div>
                          </div>
                          {getPriorityBadge(hw.priority)}
                        </div>

                        {/* Description */}
                        <p className="text-gray-700 mb-4 leading-relaxed">{hw.description}</p>

                        {/* Meta Information */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                          <div className="flex items-center gap-2 text-gray-600">
                            <Calendar className="h-4 w-4 text-indigo-500" />
                            <span>Due: {formatDate(hw.dueDate)}</span>
                          </div>
                          <div className="flex items-center gap-2 text-gray-600">
                            <Timer className="h-4 w-4 text-indigo-500" />
                            <span>Est. {hw.estimatedTime}</span>
                          </div>
                          <div className="flex items-center gap-2 text-gray-600">
                            <Users className="h-4 w-4 text-indigo-500" />
                            <span>Assigned by: {hw.assignedBy}</span>
                          </div>
                        </div>
                      </div>

                      {/* Status and Actions */}
                      <div className="flex flex-col items-end gap-3">
                        {getStatusIcon(hw.status, daysUntilDue)}
                        {hw.status !== "completed" && (
                          <button
                            onClick={() => markAsComplete(hw._id)}
                            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-lg hover:from-emerald-600 hover:to-teal-700 transition-all duration-200 shadow-md hover:shadow-lg transform hover:scale-105"
                          >
                            <CheckCircle2 className="h-4 w-4" />
                            Mark Complete
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export default HomeworkPage;