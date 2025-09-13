import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  User, Camera, Mail, Phone, GraduationCap, Trophy, Heart, Activity, School,
  Edit3, Save, X, MapPin, Calendar, Star, Zap, BookOpen, Target,
  Award, TrendingUp, Clock, Users, FileText, CheckCircle2, Circle,
  Sparkles, Medal, Crown, Flame
} from "lucide-react";
import axios from "axios";

interface StudentData {
  name: string;
  schoolId: string;
  class: string;
  section: string;
  email: string;
  phone: string;
}

interface AcademicStats {
  percentage: number;
  rank: number;
  attendance: number;
  completedAssignments: number;
  totalAssignments: number;
}

const Profile = () => {
  const navigate = useNavigate();
  const [studentData, setStudentData] = useState<StudentData | null>(null);
  const [academicStats, setAcademicStats] = useState<AcademicStats | null>(null);
  const [achievements, setAchievements] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<string>("overview");
  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    phone: "",
    class: "",
    section: "",
    password: ""
  });

  const tabs = [
    { id: "overview", label: "Overview", icon: User, color: "indigo" },
    { id: "academic", label: "Academic", icon: GraduationCap, color: "blue" },
    { id: "personal", label: "Personal", icon: Heart, color: "rose" },
    { id: "achievements", label: "Achievements", icon: Trophy, color: "amber" }
  ];

  const API_BASE = import.meta.env.VITE_API_BASE_URL;

  useEffect(() => {
    const fetchProfile = async () => {
      const token = localStorage.getItem("token");
      if (!token) {
        navigate("/");
        return;
      }

      try {
        const { data } = await axios.get(`${API_BASE}/api/profile/me`, {
          headers: { Authorization: `Bearer ${token}` }
        });

        setStudentData(data.student);
        setFormData({
          email: data.student.email || "",
          phone: data.student.phone || "",
          class: data.student.class || "",
          section: data.student.section || "",
          password: ""
        });
        setAcademicStats(data.academicStats);
        setAchievements(data.achievements || []);
        setLoading(false);
      } catch (err: any) {
        console.error("Error fetching profile:", err);

        if (err.response && err.response.status === 401) {
          alert("Session expired or not authorized. Please login again.");
          localStorage.removeItem("token");
          navigate("/");
        } else {
          setLoading(false);
        }
      }
    };

    fetchProfile();
  }, [navigate]);

  const handleSave = async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/");
      return;
    }

    try {
      const res = await axios.patch(
        `${API_BASE}/api/profile/me`,
        formData,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setStudentData({
        ...studentData!,
        class: res.data.student.class,
        section: res.data.student.section,
        email: res.data.student.email,
        phone: res.data.student.phone,
      });
      setEditMode(false);
      alert("Profile updated successfully!");
    } catch (err: any) {
      console.error(err);
      if (err.response && err.response.status === 401) {
        alert("Session expired. Please login again.");
        localStorage.removeItem("token");
        navigate("/");
      } else {
        alert("Error updating profile");
      }
    }
  };

  const getGradeLevel = (percentage: number) => {
    if (percentage >= 90) return { level: "Outstanding", color: "emerald", icon: Crown };
    if (percentage >= 80) return { level: "Excellent", color: "blue", icon: Medal };
    if (percentage >= 70) return { level: "Good", color: "indigo", icon: Award };
    if (percentage >= 60) return { level: "Average", color: "amber", icon: Star };
    return { level: "Needs Improvement", color: "red", icon: Target };
  };

  const mockAchievements = [
    { title: "Perfect Attendance", icon: CheckCircle2, color: "emerald", date: "This Month" },
    { title: "Top 10 Rank", icon: Trophy, color: "amber", date: "Last Semester" },
    { title: "Assignment Master", icon: FileText, color: "blue", date: "This Week" },
    { title: "Academic Excellence", icon: Star, color: "purple", date: "Last Year" }
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-slate-600 text-lg font-medium">Loading your profile...</p>
        </div>
      </div>
    );
  }

  if (!studentData || !academicStats) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center bg-white p-8 rounded-2xl shadow-xl">
          <p className="text-slate-600 text-lg">No profile data found.</p>
        </div>
      </div>
    );
  }

  const gradeInfo = getGradeLevel(academicStats.percentage);
  const GradeIcon = gradeInfo.icon;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      {/* Hero Profile Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-indigo-700 to-purple-800"></div>
        <div className="absolute inset-0 bg-black/20"></div>
        
        {/* Animated background elements */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-32 h-32 bg-white/10 rounded-full blur-xl animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-40 h-40 bg-purple-300/20 rounded-full blur-xl animate-pulse delay-1000"></div>
          <div className="absolute top-1/2 left-1/2 w-24 h-24 bg-blue-300/20 rounded-full blur-xl animate-pulse delay-500"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-6 py-12">
          <div className="flex flex-col lg:flex-row items-center lg:items-start gap-8">
            
            {/* Profile Picture Section */}
            <div className="relative group">
              <div className="w-40 h-40 bg-gradient-to-br from-white/30 to-white/10 rounded-3xl backdrop-blur-sm border-2 border-white/20 flex items-center justify-center shadow-2xl group-hover:shadow-3xl transition-all duration-500 group-hover:scale-105">
                <User className="h-20 w-20 text-white" />
                <div className="absolute -top-2 -right-2 w-12 h-12 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-2xl flex items-center justify-center shadow-lg">
                  <CheckCircle2 className="h-6 w-6 text-white" />
                </div>
              </div>
              
              <button className="absolute bottom-2 right-2 w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 rounded-2xl flex items-center justify-center border-4 border-white/30 transition-all duration-300 hover:scale-110 shadow-lg">
                <Camera className="h-5 w-5 text-white" />
              </button>

              {/* Status indicator */}
              <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2">
                <div className="bg-gradient-to-r from-emerald-400 to-emerald-600 px-4 py-1 rounded-full text-white text-sm font-medium shadow-lg">
                  <span className="flex items-center gap-1">
                    <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                    Active
                  </span>
                </div>
              </div>
            </div>

            {/* Main Profile Info */}
            <div className="flex-1 text-center lg:text-left">
              <div className="mb-6">
                <h1 className="text-4xl lg:text-5xl font-bold text-white mb-2 leading-tight">
                  {studentData.name}
                </h1>
                <div className="flex items-center justify-center lg:justify-start gap-2 mb-4">
                  <div className={`inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-${gradeInfo.color}-500 to-${gradeInfo.color}-600 rounded-full text-white font-medium shadow-lg`}>
                    <GradeIcon className="h-4 w-4" />
                    {gradeInfo.level}
                  </div>
                  <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-white font-medium">
                    <School className="h-4 w-4" />
                    ID: {studentData.schoolId}
                  </div>
                </div>
              </div>

              {/* Edit Controls */}
              <div className="flex justify-center lg:justify-start gap-3 mb-6">
                <button
                  onClick={() => setEditMode(!editMode)}
                  className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all duration-300 shadow-lg hover:shadow-xl ${
                    editMode 
                      ? "bg-red-500 hover:bg-red-600 text-white" 
                      : "bg-white/20 hover:bg-white/30 text-white backdrop-blur-sm"
                  }`}
                >
                  {editMode ? <X className="h-4 w-4" /> : <Edit3 className="h-4 w-4" />}
                  {editMode ? "Cancel" : "Edit Profile"}
                </button>
                {editMode && (
                  <button
                    onClick={handleSave}
                    className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white rounded-xl font-medium transition-all duration-300 shadow-lg hover:shadow-xl"
                  >
                    <Save className="h-4 w-4" />
                    Save Changes
                  </button>
                )}
              </div>

              {/* Contact & Academic Info */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div className="bg-white/15 backdrop-blur-sm rounded-2xl p-4 border border-white/20">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                      <GraduationCap className="h-5 w-5 text-white" />
                    </div>
                    <span className="text-white font-medium">Academic Info</span>
                  </div>
                  <div className="space-y-2">
                    {editMode ? (
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={formData.class}
                          onChange={(e) => setFormData({ ...formData, class: e.target.value })}
                          className="flex-1 bg-white/20 border border-white/30 rounded-lg px-3 py-2 text-white placeholder-white/70 text-sm"
                          placeholder="Class"
                        />
                        <input
                          type="text"
                          value={formData.section}
                          onChange={(e) => setFormData({ ...formData, section: e.target.value })}
                          className="flex-1 bg-white/20 border border-white/30 rounded-lg px-3 py-2 text-white placeholder-white/70 text-sm"
                          placeholder="Section"
                        />
                      </div>
                    ) : (
                      <p className="text-white/90">Class {studentData.class} - Section {studentData.section}</p>
                    )}
                  </div>
                </div>

                <div className="bg-white/15 backdrop-blur-sm rounded-2xl p-4 border border-white/20">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                      <Mail className="h-5 w-5 text-white" />
                    </div>
                    <span className="text-white font-medium">Contact</span>
                  </div>
                  <div className="space-y-2">
                    {editMode ? (
                      <>
                        <input
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full bg-white/20 border border-white/30 rounded-lg px-3 py-2 text-white placeholder-white/70 text-sm"
                          placeholder="Email"
                        />
                        <input
                          type="text"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="w-full bg-white/20 border border-white/30 rounded-lg px-3 py-2 text-white placeholder-white/70 text-sm"
                          placeholder="Phone"
                        />
                      </>
                    ) : (
                      <>
                        <p className="text-white/90 text-sm">{studentData.email}</p>
                        <p className="text-white/90 text-sm">{studentData.phone}</p>
                      </>
                    )}
                  </div>
                </div>
              </div>

              {editMode && (
                <div className="bg-white/15 backdrop-blur-sm rounded-2xl p-4 border border-white/20 mb-6">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                      <User className="h-5 w-5 text-white" />
                    </div>
                    <span className="text-white font-medium">Security</span>
                  </div>
                  <input
                    type="password"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    className="w-full bg-white/20 border border-white/30 rounded-lg px-3 py-2 text-white placeholder-white/70 text-sm"
                    placeholder="New Password (leave blank to keep current)"
                  />
                </div>
              )}
            </div>

            {/* Quick Stats Cards */}
            <div className="flex lg:flex-col gap-4">
              <div className="bg-white/15 backdrop-blur-sm rounded-2xl p-4 border border-white/20 text-center min-w-[120px]">
                <div className="w-12 h-12 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-lg">
                  <TrendingUp className="h-6 w-6 text-white" />
                </div>
                <p className="text-2xl font-bold text-white mb-1">{academicStats.percentage}%</p>
                <p className="text-white/80 text-sm">Overall Grade</p>
              </div>

              <div className="bg-white/15 backdrop-blur-sm rounded-2xl p-4 border border-white/20 text-center min-w-[120px]">
                <div className="w-12 h-12 bg-gradient-to-br from-amber-400 to-orange-500 rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-lg">
                  <Crown className="h-6 w-6 text-white" />
                </div>
                <p className="text-2xl font-bold text-white mb-1">#{academicStats.rank}</p>
                <p className="text-white/80 text-sm">Class Rank</p>
              </div>

              <div className="bg-white/15 backdrop-blur-sm rounded-2xl p-4 border border-white/20 text-center min-w-[120px]">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-lg">
                  <Users className="h-6 w-6 text-white" />
                </div>
                <p className="text-2xl font-bold text-white mb-1">{academicStats.attendance}%</p>
                <p className="text-white/80 text-sm">Attendance</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        
        {/* Navigation Tabs */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-white/50 mb-8 overflow-hidden">
          <div className="flex overflow-x-auto">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center px-6 py-4 font-medium whitespace-nowrap transition-all duration-300 border-b-2 ${
                    activeTab === tab.id
                      ? `border-${tab.color}-500 text-${tab.color}-600 bg-${tab.color}-50 shadow-lg`
                      : "border-transparent text-gray-500 hover:text-gray-700 hover:bg-gray-50"
                  }`}
                >
                  <Icon className={`h-5 w-5 mr-2 ${activeTab === tab.id ? `text-${tab.color}-600` : ""}`} />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Academic Performance Card */}
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-white/50 overflow-hidden">
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 px-6 py-4 border-b border-blue-100">
                <h3 className="text-xl font-bold text-gray-900 flex items-center">
                  <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center mr-3">
                    <TrendingUp className="h-4 w-4 text-white" />
                  </div>
                  Academic Performance
                </h3>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center">
                    <div className="w-20 h-20 mx-auto mb-4 relative">
                      <svg className="w-20 h-20 transform -rotate-90" viewBox="0 0 36 36">
                        <path
                          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                          fill="none"
                          stroke="#e5e7eb"
                          strokeWidth="2"
                        />
                        <path
                          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                          fill="none"
                          stroke="#3b82f6"
                          strokeWidth="2"
                          strokeDasharray={`${academicStats.percentage}, 100`}
                          className="transition-all duration-1000 ease-out"
                        />
                      </svg>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-lg font-bold text-blue-600">{academicStats.percentage}%</span>
                      </div>
                    </div>
                    <p className="font-semibold text-gray-900">Overall Grade</p>
                    <p className={`text-sm text-${gradeInfo.color}-600 font-medium`}>{gradeInfo.level}</p>
                  </div>

                  <div className="text-center">
                    <div className="w-20 h-20 mx-auto mb-4 relative">
                      <svg className="w-20 h-20 transform -rotate-90" viewBox="0 0 36 36">
                        <path
                          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                          fill="none"
                          stroke="#e5e7eb"
                          strokeWidth="2"
                        />
                        <path
                          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                          fill="none"
                          stroke="#10b981"
                          strokeWidth="2"
                          strokeDasharray={`${academicStats.attendance}, 100`}
                          className="transition-all duration-1000 ease-out"
                        />
                      </svg>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-lg font-bold text-emerald-600">{academicStats.attendance}%</span>
                      </div>
                    </div>
                    <p className="font-semibold text-gray-900">Attendance</p>
                    <p className="text-sm text-emerald-600 font-medium">Regular</p>
                  </div>

                  <div className="text-center">
                    <div className="w-20 h-20 mx-auto mb-4 relative">
                      <svg className="w-20 h-20 transform -rotate-90" viewBox="0 0 36 36">
                        <path
                          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                          fill="none"
                          stroke="#e5e7eb"
                          strokeWidth="2"
                        />
                        <path
                          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                          fill="none"
                          stroke="#8b5cf6"
                          strokeWidth="2"
                          strokeDasharray={`${(academicStats.completedAssignments / academicStats.totalAssignments) * 100}, 100`}
                          className="transition-all duration-1000 ease-out"
                        />
                      </svg>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-sm font-bold text-purple-600">
                          {academicStats.completedAssignments}/{academicStats.totalAssignments}
                        </span>
                      </div>
                    </div>
                    <p className="font-semibold text-gray-900">Assignments</p>
                    <p className="text-sm text-purple-600 font-medium">Completed</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Recent Achievements */}
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-white/50 overflow-hidden">
              <div className="bg-gradient-to-r from-amber-50 to-orange-50 px-6 py-4 border-b border-amber-100">
                <h3 className="text-xl font-bold text-gray-900 flex items-center">
                  <div className="w-8 h-8 bg-gradient-to-br from-amber-500 to-orange-600 rounded-xl flex items-center justify-center mr-3">
                    <Trophy className="h-4 w-4 text-white" />
                  </div>
                  Recent Achievements
                </h3>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  {mockAchievements.map((achievement, index) => {
                    const Icon = achievement.icon;
                    return (
                      <div key={index} className="flex items-center gap-4 p-4 bg-gradient-to-r from-gray-50 to-white rounded-xl border border-gray-100 hover:shadow-md transition-all duration-300">
                        <div className={`w-12 h-12 bg-gradient-to-br from-${achievement.color}-400 to-${achievement.color}-600 rounded-xl flex items-center justify-center shadow-md`}>
                          <Icon className="h-6 w-6 text-white" />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold text-gray-900">{achievement.title}</h4>
                          <p className="text-sm text-gray-600">{achievement.date}</p>
                        </div>
                        <div className="flex items-center text-amber-500">
                          <Sparkles className="h-4 w-4" />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            
            {/* Progress Overview */}
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-white/50 overflow-hidden">
              <div className="bg-gradient-to-r from-indigo-50 to-purple-50 px-6 py-4 border-b border-indigo-100">
                <h3 className="text-lg font-semibold text-gray-900 flex items-center">
                  <div className="w-6 h-6 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center mr-2">
                    <Activity className="h-3 w-3 text-white" />
                  </div>
                  Progress Overview
                </h3>
              </div>
              <div className="p-6 space-y-6">
                
                {/* Attendance Progress */}
                <div>
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-gray-700 font-medium">Attendance Rate</span>
                    <span className="font-bold text-emerald-600">{academicStats.attendance}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-emerald-400 to-emerald-600 h-3 rounded-full transition-all duration-1000 ease-out shadow-sm"
                      style={{ width: `${academicStats.attendance}%` }}
                    ></div>
                  </div>
                  <div className="mt-2 flex items-center text-sm text-gray-600">
                    <CheckCircle2 className="h-4 w-4 text-emerald-500 mr-1" />
                    Excellent attendance record
                  </div>
                </div>

                {/* Assignment Progress */}
                <div>
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-gray-700 font-medium">Assignments</span>
                    <span className="font-bold text-blue-600">
                      {academicStats.completedAssignments}/{academicStats.totalAssignments}
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-blue-400 to-blue-600 h-3 rounded-full transition-all duration-1000 ease-out shadow-sm"
                      style={{ width: `${(academicStats.completedAssignments / academicStats.totalAssignments) * 100}%` }}
                    ></div>
                  </div>
                  <div className="mt-2 flex items-center text-sm text-gray-600">
                    <FileText className="h-4 w-4 text-blue-500 mr-1" />
                    {academicStats.totalAssignments - academicStats.completedAssignments} assignments pending
                  </div>
                </div>

                {/* Academic Rank */}
                <div>
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-gray-700 font-medium">Class Rank</span>
                    <span className="font-bold text-amber-600">#{academicStats.rank}</span>
                  </div>
                  <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl p-4 border border-amber-100">
                    <div className="flex items-center justify-center">
                      <Crown className="h-8 w-8 text-amber-500 mr-2" />
                      <div className="text-center">
                        <p className="text-sm text-amber-700 font-medium">Top Performer</p>
                        <p className="text-xs text-amber-600">Keep up the great work!</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Stats Card */}
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-white/50 overflow-hidden">
              <div className="bg-gradient-to-r from-emerald-50 to-teal-50 px-6 py-4 border-b border-emerald-100">
                <h3 className="text-lg font-semibold text-gray-900 flex items-center">
                  <div className="w-6 h-6 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-lg flex items-center justify-center mr-2">
                    <Zap className="h-3 w-3 text-white" />
                  </div>
                  Quick Stats
                </h3>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl">
                    <div className="flex items-center">
                      <BookOpen className="h-5 w-5 text-blue-600 mr-2" />
                      <span className="text-gray-700 font-medium">Subjects</span>
                    </div>
                    <span className="font-bold text-blue-600">8</span>
                  </div>
                  
                  <div className="flex items-center justify-between p-3 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl">
                    <div className="flex items-center">
                      <Clock className="h-5 w-5 text-purple-600 mr-2" />
                      <span className="text-gray-700 font-medium">Study Hours</span>
                    </div>
                    <span className="font-bold text-purple-600">42h</span>
                  </div>

                  <div className="flex items-center justify-between p-3 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-xl">
                    <div className="flex items-center">
                      <Target className="h-5 w-5 text-emerald-600 mr-2" />
                      <span className="text-gray-700 font-medium">Goals Met</span>
                    </div>
                    <span className="font-bold text-emerald-600">15/18</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Motivational Card */}
            <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl shadow-lg overflow-hidden">
              <div className="p-6 text-white">
                <div className="flex items-center mb-4">
                  <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center mr-3">
                    <Flame className="h-5 w-5 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold">Keep Going!</h3>
                </div>
                <p className="text-indigo-100 mb-4 leading-relaxed">
                  You're performing exceptionally well! Your dedication to academics is truly inspiring.
                </p>
                <div className="bg-white/20 rounded-xl p-3 backdrop-blur-sm">
                  <p className="text-sm font-medium text-center">
                    🎯 Next Goal: Maintain top 5 rank
                  </p>
                </div>
              </div>
            </div>

            {/* Study Streak Card */}
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-white/50 overflow-hidden">
              <div className="bg-gradient-to-r from-rose-50 to-pink-50 px-6 py-4 border-b border-rose-100">
                <h3 className="text-lg font-semibold text-gray-900 flex items-center">
                  <div className="w-6 h-6 bg-gradient-to-br from-rose-500 to-pink-600 rounded-lg flex items-center justify-center mr-2">
                    <Flame className="h-3 w-3 text-white" />
                  </div>
                  Study Streak
                </h3>
              </div>
              <div className="p-6 text-center">
                <div className="w-20 h-20 bg-gradient-to-br from-rose-400 to-pink-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                  <span className="text-2xl font-bold text-white">7</span>
                </div>
                <p className="font-semibold text-gray-900 mb-1">Days Streak</p>
                <p className="text-sm text-gray-600">You're on fire! 🔥</p>
                
                <div className="mt-4 grid grid-cols-7 gap-1">
                  {[1,2,3,4,5,6,7].map((day) => (
                    <div key={day} className={`h-6 w-6 rounded-lg ${
                      day <= 7 ? 'bg-gradient-to-br from-rose-400 to-pink-600' : 'bg-gray-200'
                    }`}></div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;