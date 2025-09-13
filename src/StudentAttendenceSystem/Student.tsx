import React, { useState, useEffect } from "react";
import {
  CheckCircle,
  XCircle,
  Clock,
  HelpCircle,
  User,
  Calendar,
  TrendingUp,
  Eye,
  Filter,
  Download,
  Bell,
  Target,
  Award,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  BookOpen,
  Activity
} from "lucide-react";

// Types
interface StudentInfo {
  schoolId: string;  
  name: string;
  rollNumber: string;
  class: string;
  username: string;
}

interface AttendanceRecord {
  date: string;
  status: "Present" | "Absent" | "Late" | string;
  student?: StudentInfo;
}

// Utils
const formatDate = (dateStr: string): string => {
  const date = new Date(dateStr);
  return date.toLocaleDateString("en-US", {
    weekday: "short",
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};

const getStatusColor = (status: string): string => {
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

const getStatusBg = (status: string): string => {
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

const getStatusIcon = (status: string): React.ReactElement => {
  switch (status) {
    case "Present":
      return <CheckCircle className="text-emerald-600 w-5 h-5" />;
    case "Absent":
      return <XCircle className="text-rose-600 w-5 h-5" />;
    case "Late":
      return <Clock className="text-amber-600 w-5 h-5" />;
    default:
      return <HelpCircle className="text-slate-600 w-5 h-5" />;
  }
};

const Student = () => {
  const [attendanceRecords, setAttendanceRecords] = useState<AttendanceRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [studentData, setStudentData] = useState<StudentInfo & {
    totalDays: number;
    presentDays: number;
    absentDays: number;
  }>({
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
    "January","February","March","April","May","June",
    "July","August","September","October","November","December"
  ];

  const attendancePercentage = studentData.totalDays > 0 
    ? Math.round((studentData.presentDays / studentData.totalDays) * 100)
    : 0;

  const filteredRecords = attendanceRecords.filter(record => {
    const recordDate = new Date(record.date);
    return recordDate.getMonth() === selectedMonth && recordDate.getFullYear() === selectedYear;
  });

  const monthlyStats = {
    present: filteredRecords.filter((r: AttendanceRecord) => r.status === "Present").length,
    absent: filteredRecords.filter((r: AttendanceRecord) => r.status === "Absent").length,
    total: filteredRecords.length,
  };

  const monthlyPercentage = monthlyStats.total > 0
    ? Math.round((monthlyStats.present / monthlyStats.total) * 100)
    : 0;

  const API_BASE_URL: string = import.meta.env.VITE_API_BASE_URL;

  // Fetch attendance from API
  const fetchTodaysAttendance = async (schoolId: string) => {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`${API_BASE_URL}/attendance/today/${schoolId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      console.log("Today's attendance:", data);
    } catch (error) {
      console.error("Error fetching today's attendance:", error);
    }
  };

  const syncOfflineLogs = async (logs: AttendanceRecord[]) => {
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
    } catch (error) {
      console.error("Error syncing offline logs:", error);
    }
  };

  const fetchAttendance = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) throw new Error("No token found");

      const res = await fetch(`${API_BASE_URL}/api/attendance/student`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!res.ok) throw new Error("Failed to fetch attendance");
      const data = await res.json();

setStudentData({
  schoolId: data.schoolId,
  name: data.name,
  rollNumber: data.username,       // use username as roll number
  class: data.records[0]?.student?.class || "", // get from populated student
  username: data.username,
  totalDays: data.totalDays,
  presentDays: data.presentDays,
  absentDays: data.absentDays,
});

setAttendanceRecords(
  (data.records || []).map((r: any) => ({
    date: r.date,
    status: r.status || "Absent",
    student: {
      name: r.student?.name || "",
      rollNumber: r.student?.username || "",
      class: r.student?.class || "",
    },
  }))
);


      setLoading(false);
    } catch (error) {
      console.error("Error fetching attendance:", error);
      setLoading(false);
    }
  };

  useEffect(() => {
    const init = async () => {
      const offlineLogs: AttendanceRecord[] = JSON.parse(localStorage.getItem("offlineLogs") || "[]");
      if (offlineLogs.length > 0) {
        await syncOfflineLogs(offlineLogs);
        localStorage.removeItem("offlineLogs");
      }
      await fetchAttendance();
    };
    init();
  }, []);

  const navigateMonth = (direction: 'prev' | 'next') => {
    if (direction === 'prev') {
      if (selectedMonth === 0) {
        setSelectedMonth(11);
        setSelectedYear(selectedYear - 1);
      } else {
        setSelectedMonth(selectedMonth - 1);
      }
    } else {
      if (selectedMonth === 11) {
        setSelectedMonth(0);
        setSelectedYear(selectedYear + 1);
      } else {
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
      } else {
        break;
      }
    }
    return streak;
  };

  const getAttendanceGrade = (percentage: number) => {
    if (percentage >= 95) return { grade: 'A+', color: 'text-emerald-600', bg: 'bg-emerald-100' };
    if (percentage >= 90) return { grade: 'A', color: 'text-emerald-600', bg: 'bg-emerald-100' };
    if (percentage >= 85) return { grade: 'B+', color: 'text-blue-600', bg: 'bg-blue-100' };
    if (percentage >= 80) return { grade: 'B', color: 'text-blue-600', bg: 'bg-blue-100' };
    if (percentage >= 75) return { grade: 'C+', color: 'text-amber-600', bg: 'bg-amber-100' };
    if (percentage >= 70) return { grade: 'C', color: 'text-amber-600', bg: 'bg-amber-100' };
    return { grade: 'D', color: 'text-rose-600', bg: 'bg-rose-100' };
  };

  const attendanceGrade = getAttendanceGrade(attendancePercentage);
  const currentStreak = getAttendanceStreak();

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="relative">
            <div className="w-16 h-16 border-4 border-blue-200 rounded-full animate-spin border-t-blue-600"></div>
            <User className="w-6 h-6 text-blue-600 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" />
          </div>
          <div>
            <p className="text-lg font-medium text-slate-700">Loading your attendance</p>
            <p className="text-sm text-slate-500">Please wait while we fetch your data...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header Section */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
            <div className="flex items-center space-x-4">
              <div className="relative">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center shadow-lg">
                  <User className="w-8 h-8 text-white" />
                </div>
                <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-emerald-500 rounded-full border-2 border-white flex items-center justify-center">
                  <Activity className="w-3 h-3 text-white" />
                </div>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-slate-900">{studentData.name}</h1>
                <div className="flex items-center space-x-4 text-sm text-slate-600">
                  <span className="flex items-center space-x-1">
                    <BookOpen className="w-4 h-4" />
                    <span>ID: {studentData.schoolId || "Loading..."}</span>
                  </span>
                  <span className="flex items-center space-x-1">
                    <Target className="w-4 h-4" />
                    <span>{studentData.class}</span>
                  </span>
                </div>
              </div>
            </div>
            
            <div className="flex items-center space-x-6">
              <div className="text-center">
                <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${attendanceGrade.bg} ${attendanceGrade.color}`}>
                  <Award className="w-4 h-4 mr-1" />
                  Grade {attendanceGrade.grade}
                </div>
                <p className="text-xs text-slate-500 mt-1">Attendance Grade</p>
              </div>
              
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600">{attendancePercentage}%</div>
                <p className="text-xs text-slate-500">Overall Rate</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Quick Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">Total Days</p>
                <p className="text-2xl font-bold text-slate-900">{studentData.totalDays}</p>
              </div>
              <div className="p-2 bg-blue-50 rounded-lg">
                <Calendar className="w-5 h-5 text-blue-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">Present</p>
                <p className="text-2xl font-bold text-emerald-600">{studentData.presentDays}</p>
              </div>
              <div className="p-2 bg-emerald-50 rounded-lg">
                <CheckCircle className="w-5 h-5 text-emerald-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">Absent</p>
                <p className="text-2xl font-bold text-rose-600">{studentData.absentDays}</p>
              </div>
              <div className="p-2 bg-rose-50 rounded-lg">
                <XCircle className="w-5 h-5 text-rose-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">Streak</p>
                <p className="text-2xl font-bold text-amber-600">{currentStreak}</p>
              </div>
              <div className="p-2 bg-amber-50 rounded-lg">
                <TrendingUp className="w-5 h-5 text-amber-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">This Month</p>
                <p className="text-2xl font-bold text-purple-600">{monthlyPercentage}%</p>
              </div>
              <div className="p-2 bg-purple-50 rounded-lg">
                <Activity className="w-5 h-5 text-purple-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Attendance Records */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200">
          <div className="px-6 py-4 border-b border-slate-200">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
              <div>
                <h2 className="text-lg font-semibold text-slate-900">Attendance Records</h2>
                <p className="text-sm text-slate-600">Track your daily attendance and performance</p>
              </div>
              
              <div className="flex items-center space-x-3">
                <button
                  onClick={() => navigateMonth('prev')}
                  className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
                >
                  <ChevronLeft className="w-5 h-5 text-slate-600" />
                </button>
                
                <div className="px-4 py-2 bg-slate-50 rounded-lg font-medium text-slate-900 min-w-[140px] text-center">
                  {months[selectedMonth]} {selectedYear}
                </div>
                
                <button
                  onClick={() => navigateMonth('next')}
                  className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
                >
                  <ChevronRight className="w-5 h-5 text-slate-600" />
                </button>
              </div>
            </div>
          </div>

          <div className="p-6">
            {filteredRecords.length > 0 ? (
              <div className="space-y-3">
                {filteredRecords.map((record, index) => {
                  const recordDate = new Date(record.date);
                  const isToday = recordDate.toDateString() === new Date().toDateString();
                  
                  return (
                    <div
                      key={index}
                      className={`flex items-center justify-between p-4 rounded-xl border transition-all hover:shadow-md ${getStatusBg(record.status)} ${isToday ? 'ring-2 ring-blue-200 ring-offset-2' : ''}`}
                    >
                      <div className="flex items-center space-x-4">
                        <div className="flex-shrink-0">
                          {getStatusIcon(record.status)}
                        </div>
                        <div>
                          <p className="font-medium text-slate-900">
                            {formatDate(record.date)}
                            {isToday && (
                              <span className="ml-2 inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-blue-100 text-blue-800">
                                Today
                              </span>
                            )}
                          </p>
                          <p className="text-sm text-slate-600">
                            {recordDate.toLocaleDateString('en-US', { weekday: 'long' })}
                          </p>
                        </div>
                      </div>
                      
                      <div className="text-right">
                        <span className={`font-semibold ${getStatusColor(record.status)}`}>
                          {record.status}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Calendar className="w-8 h-8 text-slate-400" />
                </div>
                <h3 className="text-lg font-medium text-slate-900 mb-2">No Records Found</h3>
                <p className="text-slate-600">
                  No attendance records found for {months[selectedMonth]} {selectedYear}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Student;