import React, { useState, useEffect } from "react";
import { Users, FileText, Award, Target } from "lucide-react";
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

  if (loading) return <div className="text-center mt-20">Loading...</div>;
  if (error) return <div className="text-center mt-20 text-red-600">{error}</div>;
  if (!dashboardData) return <div className="text-center mt-20">No data available</div>;

  const { studentInfo, attendance, assignments } = dashboardData;

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-cyan-50">
      <div className="max-w-7xl mx-auto px-4 py-6">

        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900">
            {getGreeting()}, {studentInfo.name}! 👋
          </h2>
          <p className="text-lg text-gray-600">Here's your academic overview for today.</p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">

          {/* Overall Attendance */}
          <div className="bg-white rounded-xl shadow p-6 flex justify-between items-center">
            <div>
              <p className="text-gray-500 font-medium">Overall Attendance</p>
              <p className="text-3xl font-bold text-green-600">{attendance.attendancePercentage}%</p>
              <p className="text-gray-500 mt-1">{attendance.presentDays}/{attendance.totalDays} classes</p>
            </div>
            <div className="bg-green-100 rounded-xl w-12 h-12 flex items-center justify-center">
              <Users className="text-green-600 w-6 h-6"/>
            </div>
          </div>

          {/* Assignments */}
          <div className="bg-white rounded-xl shadow p-6 flex justify-between items-center">
            <div>
              <p className="text-gray-500 font-medium">Assignments</p>
              <p className="text-3xl font-bold text-blue-600">{assignments.completed}/{assignments.total}</p>
              <p className="text-gray-500 mt-1">{assignments.pending} pending</p>
            </div>
            <div className="bg-blue-100 rounded-xl w-12 h-12 flex items-center justify-center">
              <FileText className="text-blue-600 w-6 h-6"/>
            </div>
          </div>

          {/* Average Grade */}
          <div className="bg-white rounded-xl shadow p-6 flex justify-between items-center">
            <div>
              <p className="text-gray-500 font-medium">Average Grade</p>
              <p className="text-3xl font-bold text-purple-600">{assignments.avgGrade}%</p>
            </div>
            <div className="bg-purple-100 rounded-xl w-12 h-12 flex items-center justify-center">
              <Award className="text-purple-600 w-6 h-6"/>
            </div>
          </div>

          {/* This Week Attendance */}
          <div className="bg-white rounded-xl shadow p-6 flex justify-between items-center">
            <div>
              <p className="text-gray-500 font-medium">This Week</p>
              <p className="text-3xl font-bold text-indigo-600">{attendance.thisWeekPercentage}%</p>
            </div>
            <div className="bg-indigo-100 rounded-xl w-12 h-12 flex items-center justify-center">
              <Target className="text-indigo-600 w-6 h-6"/>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Dashboard;
