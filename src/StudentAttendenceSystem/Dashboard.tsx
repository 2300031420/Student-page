import React, { useState, useEffect } from "react";
import { Users, FileText, Award, Target, Calendar, Bell, TrendingUp, Clock, BookOpen, ChevronRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

// Types
interface AttendanceData {
  totalDays: number;
  presentDays: number;
  absentDays: number;
  attendancePercentage: number;
  thisWeek: number;
  thisWeekTotal: number;
  thisWeekPercentage: number;
}

interface AssignmentsData {
  completed: number;
  pending: number;
  total: number;
  avgGrade: number;
}

interface StudentInfo {
  name: string;
  studentId: string;
  program?: string;
}

interface DashboardData {
  studentInfo: StudentInfo;
  attendance: AttendanceData;
  assignments: AssignmentsData;
  upcomingClasses?: any[];
  announcements?: any[];
  performance?: any[];
}

const Dashboard: React.FC = () => {
  const [currentTime, setCurrentTime] = useState<Date>(new Date());
  const [dashboardData, setDashboardData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");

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
        if (!token) throw new Error("No token found");

        const res = await axios.get(`${API_BASE}/api/portal/dashboard`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        console.log("Dashboard API response:", res.data);
        // Ensure assignments object exists and has defaults
        const data: DashboardData = {
          ...res.data,
          assignments: {
            completed: res.data.assignments?.completed ?? 0,
            pending: res.data.assignments?.pending ?? 0,
            total: res.data.assignments?.total ?? 0,
            avgGrade: res.data.assignments?.avgGrade ?? 0,
          },
        };

        setDashboardData(data);
      } catch (err: any) {
        console.error("Failed to fetch dashboard data:", err);
        setError(err?.response?.data?.message || err.message || "Unknown error");
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, [API_BASE]);

  const getGreeting = () => {
    const hour = currentTime.getHours();
    if (hour < 12) return "Good Morning";
    if (hour < 17) return "Good Afternoon";
    return "Good Evening";
  };

  const handleLogout = () => {
    localStorage.clear();
    sessionStorage.clear();
    navigate("/");
  };

  const getAttendanceColor = (percentage: number) => {
    if (percentage >= 85) return "text-emerald-600 bg-emerald-50";
    if (percentage >= 75) return "text-amber-600 bg-amber-50";
    return "text-red-600 bg-red-50";
  };

  const getGradeColor = (grade: number) => {
    if (grade >= 90) return "text-emerald-600 bg-emerald-50";
    if (grade >= 80) return "text-blue-600 bg-blue-50";
    if (grade >= 70) return "text-amber-600 bg-amber-50";
    return "text-red-600 bg-red-50";
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-slate-600 text-lg font-medium">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center bg-white p-8 rounded-2xl shadow-xl">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-red-600 text-2xl">⚠</span>
          </div>
          <p className="text-red-600 text-lg font-medium">{error}</p>
        </div>
      </div>
    );
  }

  if (!dashboardData) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center bg-white p-8 rounded-2xl shadow-xl">
          <p className="text-slate-600 text-lg">No data available</p>
        </div>
      </div>
    );
  }

  const { studentInfo, attendance, assignments } = dashboardData;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      {/* Header with floating effect */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 via-indigo-600/10 to-purple-600/10"></div>
        <div className="relative max-w-7xl mx-auto px-6 py-8">
          <div className="flex justify-between items-start mb-2">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-xl flex items-center justify-center shadow-lg">
                  <BookOpen className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-4xl font-bold bg-gradient-to-r from-slate-800 via-slate-700 to-slate-600 bg-clip-text text-transparent">
                    {getGreeting()}, {studentInfo.name}
                  </h1>
                  <p className="text-slate-600 font-medium flex items-center gap-2">
                    <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                    Student ID: {studentInfo.studentId}
                  </p>
                </div>
              </div>
            </div>
            <div className="text-right">
              <div className="bg-white/70 backdrop-blur-sm rounded-xl px-4 py-3 shadow-lg border border-white/20">
                <div className="flex items-center gap-2 text-slate-700">
                  <Clock className="w-4 h-4" />
                  <span className="font-semibold">
                    {currentTime.toLocaleTimeString([], {
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </span>
                </div>
                <p className="text-sm text-slate-600 mt-1">
                  {currentTime.toLocaleDateString([], {
                    weekday: 'long',
                    month: 'short',
                    day: 'numeric'
                  })}
                </p>
              </div>
            </div>
          </div>
          
          <p className="text-lg text-slate-600 max-w-2xl">
            Here's your comprehensive academic overview. Stay on track with your goals and achievements.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 pb-12">
        
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">
          
          {/* Overall Attendance Card */}
          <div className="group bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-white/50 p-6 hover:shadow-2xl hover:bg-white transition-all duration-300 hover:-translate-y-1">
            <div className="flex justify-between items-start mb-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl flex items-center justify-center shadow-lg">
                    <Users className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-slate-600 font-semibold">Overall Attendance</span>
                </div>
                <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-bold ${getAttendanceColor(attendance.attendancePercentage)}`}>
                  {attendance.attendancePercentage}%
                </div>
              </div>
              <div className="text-right">
                <div className="w-16 h-16 relative">
                  <svg className="w-16 h-16 transform -rotate-90" viewBox="0 0 36 36">
                    <path
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      fill="none"
                      stroke="#e5e7eb"
                      strokeWidth="2"
                    />
                    <path
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      fill="none"
                      stroke={attendance.attendancePercentage >= 85 ? "#10b981" : attendance.attendancePercentage >= 75 ? "#f59e0b" : "#ef4444"}
                      strokeWidth="2"
                      strokeDasharray={`${attendance.attendancePercentage}, 100`}
                      className="transition-all duration-1000 ease-out"
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-xs font-bold text-slate-700">{attendance.attendancePercentage}%</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-slate-50 rounded-xl p-3">
              <div className="flex justify-between text-sm">
                <span className="text-slate-600">Present</span>
                <span className="font-semibold text-emerald-600">{attendance.presentDays} days</span>
              </div>
              <div className="flex justify-between text-sm mt-1">
                <span className="text-slate-600">Total</span>
                <span className="font-semibold">{attendance.totalDays} days</span>
              </div>
            </div>
          </div>

          {/* Assignments Card */}
          <div className="group bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-white/50 p-6 hover:shadow-2xl hover:bg-white transition-all duration-300 hover:-translate-y-1">
            <div className="flex justify-between items-start mb-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg">
                    <FileText className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-slate-600 font-semibold">Assignments</span>
                </div>
                <div className="text-3xl font-bold text-blue-600 mb-1">
                  {assignments.completed}<span className="text-slate-400 text-xl">/{assignments.total}</span>
                </div>
              </div>
              <div className="text-right">
                <TrendingUp className="w-8 h-8 text-blue-500 mb-2" />
                <div className="text-sm text-slate-600">
                  {Math.round((assignments.completed / assignments.total) * 100)}% Complete
                </div>
              </div>
            </div>
            <div className="space-y-2">
              <div className="bg-blue-50 rounded-lg p-3">
                <div className="flex justify-between items-center">
                  <span className="text-blue-700 font-medium text-sm">Completed</span>
                  <span className="text-blue-800 font-bold">{assignments.completed}</span>
                </div>
              </div>
              {assignments.pending > 0 && (
                <div className="bg-amber-50 rounded-lg p-3">
                  <div className="flex justify-between items-center">
                    <span className="text-amber-700 font-medium text-sm">Pending</span>
                    <span className="text-amber-800 font-bold">{assignments.pending}</span>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Average Grade Card */}
          <div className="group bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-white/50 p-6 hover:shadow-2xl hover:bg-white transition-all duration-300 hover:-translate-y-1">
            <div className="flex justify-between items-start mb-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl flex items-center justify-center shadow-lg">
                    <Award className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-slate-600 font-semibold">Average Grade</span>
                </div>
                <div className={`inline-flex items-center px-4 py-2 rounded-xl text-2xl font-bold ${getGradeColor(assignments.avgGrade)}`}>
                  {assignments.avgGrade}%
                </div>
              </div>
              <div className="text-right">
                <div className="w-16 h-2 bg-slate-200 rounded-full overflow-hidden mb-2">
                  <div 
                    className={`h-full transition-all duration-1000 ease-out ${
                      assignments.avgGrade >= 90 ? "bg-emerald-500" :
                      assignments.avgGrade >= 80 ? "bg-blue-500" :
                      assignments.avgGrade >= 70 ? "bg-amber-500" : "bg-red-500"
                    }`}
                    style={{ width: `${assignments.avgGrade}%` }}
                  ></div>
                </div>
                <div className="text-xs text-slate-600">
                  {assignments.avgGrade >= 90 ? "Excellent" :
                   assignments.avgGrade >= 80 ? "Good" :
                   assignments.avgGrade >= 70 ? "Average" : "Needs Improvement"}
                </div>
              </div>
            </div>
            <div className="bg-purple-50 rounded-xl p-3">
              <div className="text-center">
                <div className="text-purple-800 font-semibold text-sm">Performance Trend</div>
                <div className="flex items-center justify-center gap-1 mt-1">
                  <span className="text-purple-600 text-lg">📈</span>
                  <span className="text-purple-700 font-bold">Improving</span>
                </div>
              </div>
            </div>
          </div>

          {/* This Week Attendance */}
          <div className="group bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-white/50 p-6 hover:shadow-2xl hover:bg-white transition-all duration-300 hover:-translate-y-1">
            <div className="flex justify-between items-start mb-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                    <Target className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-slate-600 font-semibold">This Week</span>
                </div>
                <div className={`inline-flex items-center px-3 py-1 rounded-full text-lg font-bold ${getAttendanceColor(attendance.thisWeekPercentage)}`}>
                  {attendance.thisWeekPercentage}%
                </div>
              </div>
              <div className="text-right">
                <Calendar className="w-8 h-8 text-indigo-500 mb-2" />
                <div className="text-sm text-slate-600">Weekly Goal</div>
              </div>
            </div>
            <div className="bg-indigo-50 rounded-xl p-3">
              <div className="flex justify-between text-sm mb-2">
                <span className="text-indigo-700">This Week</span>
                <span className="font-bold text-indigo-800">{attendance.thisWeek}/{attendance.thisWeekTotal}</span>
              </div>
              <div className="w-full bg-indigo-200 rounded-full h-2">
                <div 
                  className="bg-gradient-to-r from-indigo-500 to-purple-600 h-2 rounded-full transition-all duration-1000 ease-out"
                  style={{ width: `${(attendance.thisWeek / attendance.thisWeekTotal) * 100}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl p-6 text-white shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 cursor-pointer">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Quick Actions</h3>
              <ChevronRight className="w-5 h-5 opacity-70" />
            </div>
            <p className="opacity-90 text-sm mb-4">Access frequently used features</p>
            <div className="flex gap-2">
              <span className="bg-white/20 px-3 py-1 rounded-full text-xs">Attendance</span>
              <span className="bg-white/20 px-3 py-1 rounded-full text-xs">Assignments</span>
            </div>
          </div>

          <div className="bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl p-6 text-white shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 cursor-pointer">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Notifications</h3>
              <Bell className="w-5 h-5" />
            </div>
            <p className="opacity-90 text-sm mb-4">Stay updated with latest announcements</p>
            <div className="bg-white/20 rounded-lg p-2">
              <span className="text-xs opacity-90">2 new updates available</span>
            </div>
          </div>

          <div className="bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl p-6 text-white shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 cursor-pointer">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Performance</h3>
              <TrendingUp className="w-5 h-5" />
            </div>
            <p className="opacity-90 text-sm mb-4">Track your academic progress</p>
            <div className="flex items-center gap-2">
              <span className="text-2xl">📊</span>
              <span className="text-sm opacity-90">View detailed analytics</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;