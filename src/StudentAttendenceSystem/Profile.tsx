import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom"; // <- for redirect
import {
  User, Camera, Mail, Phone, GraduationCap,
  Trophy, Heart, Activity, School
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
  const navigate = useNavigate(); // <- used for redirect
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
    { id: "overview", label: "Overview", icon: User },
    { id: "academic", label: "Academic", icon: GraduationCap },
    { id: "personal", label: "Personal", icon: Heart },
    { id: "achievements", label: "Achievements", icon: Trophy }
  ];
   const API_BASE = import.meta.env.VITE_API_BASE_URL;
  useEffect(() => {
    const fetchProfile = async () => {
      const token = localStorage.getItem("token");
      if (!token) {
        // No token found, redirect to login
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

        // Handle 401 errors specifically
        if (err.response && err.response.status === 401) {
          alert("Session expired or not authorized. Please login again.");
          localStorage.removeItem("token"); // remove invalid token
          navigate("/"); // redirect to login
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


  if (loading) return <div className="p-6 text-center">Loading profile...</div>;
  if (!studentData || !academicStats) return <div className="p-6 text-center">No profile data found.</div>;

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-cyan-50">
      <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6 py-4 sm:py-6 lg:py-8">
        {/* Profile Header Card */}
        <div className="bg-white rounded-xl sm:rounded-2xl shadow-lg border border-gray-100 overflow-hidden mb-4 sm:mb-6 lg:mb-8">
          <div className="bg-gradient-to-r from-indigo-600 to-purple-600 px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
            <div className="flex flex-col lg:flex-row items-center lg:items-start space-y-4 lg:space-y-0 lg:space-x-6">
              {/* Profile Picture */}
              <div className="relative">
                <div className="w-24 h-24 sm:w-28 sm:h-28 lg:w-32 lg:h-32 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm border-2 sm:border-4 border-white/30">
                  <User className="h-12 w-12 sm:h-14 sm:w-14 lg:h-16 lg:w-16 text-white" />
                </div>
                <button className="absolute bottom-0 right-0 w-8 h-8 sm:w-9 sm:h-9 lg:w-10 lg:h-10 bg-indigo-500 hover:bg-indigo-600 rounded-full flex items-center justify-center border-2 sm:border-4 border-white transition-colors">
                  <Camera className="h-3 w-3 sm:h-4 sm:w-4 text-white" />
                </button>
              </div>

              {/* Basic Info */}
              <div className="flex-1 text-center lg:text-left">
                <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white mb-2 break-words">{studentData.name}</h2>
                
                <div className="flex justify-center lg:justify-start mb-2">
                  <button
                    className="px-3 py-1 bg-indigo-500 text-white rounded hover:bg-indigo-600"
                    onClick={() => setEditMode(!editMode)}
                  >
                    {editMode ? "Cancel" : "Edit Profile"}
                  </button>
                  {editMode && (
                    <button
                      className="ml-2 px-3 py-1 bg-green-500 text-white rounded hover:bg-green-600"
                      onClick={handleSave}
                    >
                      Save Changes
                    </button>
                  )}
                </div>

                <div className="flex flex-col lg:flex-row lg:items-center lg:space-x-6 space-y-2 lg:space-y-0">
                  <div className="flex items-center justify-center lg:justify-start text-indigo-100">
                    <School className="h-4 w-4 sm:h-5 sm:w-5 mr-1 sm:mr-2" />
                    <span className="font-medium text-sm sm:text-base">School ID: {studentData.schoolId}</span>
                  </div>
                  <div className="flex items-center justify-center lg:justify-start text-indigo-100">
                    <GraduationCap className="h-4 w-4 sm:h-5 sm:w-5 mr-1 sm:mr-2" />
                    {editMode ? (
                      <input
                        type="text"
                        value={formData.class}
                        onChange={(e) => setFormData({ ...formData, class: e.target.value })}
                        className="text-black text-xs sm:text-sm px-1 rounded"
                        placeholder="Class"
                      />
                    ) : (
                      <span className="font-medium text-sm sm:text-base">Class {studentData.class} - {studentData.section}</span>
                    )}
                    {editMode && (
                      <input
                        type="text"
                        value={formData.section}
                        onChange={(e) => setFormData({ ...formData, section: e.target.value })}
                        className="ml-2 text-black text-xs sm:text-sm px-1 rounded"
                        placeholder="Section"
                      />
                    )}
                  </div>
                </div>

                <div className="mt-3 sm:mt-4 flex flex-col lg:flex-row lg:items-center lg:space-x-6 space-y-2 lg:space-y-0">
                  <div className="flex items-center justify-center lg:justify-start text-indigo-100">
                    <Mail className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
                    {editMode ? (
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="text-black text-xs sm:text-sm px-1 rounded"
                        placeholder="Email"
                      />
                    ) : (
                      <span className="text-xs sm:text-sm truncate">{studentData.email}</span>
                    )}
                  </div>
                  <div className="flex items-center justify-center lg:justify-start text-indigo-100">
                    <Phone className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
                    {editMode ? (
                      <input
                        type="text"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="text-black text-xs sm:text-sm px-1 rounded"
                        placeholder="Phone"
                      />
                    ) : (
                      <span className="text-xs sm:text-sm">{studentData.phone}</span>
                    )}
                  </div>
                </div>

                {editMode && (
                  <div className="mt-2 flex flex-col lg:flex-row lg:items-center lg:space-x-4 space-y-2 lg:space-y-0">
                    <input
                      type="password"
                      value={formData.password}
                      onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                      className="text-black text-xs sm:text-sm px-1 rounded"
                      placeholder="New Password"
                    />
                  </div>
                )}
              </div>

              {/* Quick Stats */}
              <div className="flex lg:flex-col space-x-2 sm:space-x-3 lg:space-x-0 lg:space-y-3 sm:lg:space-y-4">
                <div className="text-center bg-white/10 backdrop-blur-sm rounded-lg px-2 sm:px-3 lg:px-4 py-2 sm:py-3 border border-white/20">
                  <p className="text-lg sm:text-xl lg:text-2xl font-bold text-white">{academicStats.percentage}</p>
                  <p className="text-xs text-indigo-100">Percentage</p>
                </div>
                <div className="text-center bg-white/10 backdrop-blur-sm rounded-lg px-2 sm:px-3 lg:px-4 py-2 sm:py-3 border border-white/20">
                  <p className="text-lg sm:text-xl lg:text-2xl font-bold text-white">#{academicStats.rank}</p>
                  <p className="text-xs text-indigo-100">Rank</p>
                </div>
                <div className="text-center bg-white/10 backdrop-blur-sm rounded-lg px-2 sm:px-3 lg:px-4 py-2 sm:py-3 border border-white/20">
                  <p className="text-lg sm:text-xl lg:text-2xl font-bold text-white">{academicStats.attendance}%</p>
                  <p className="text-xs text-indigo-100">Attendance</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 mb-4 sm:mb-6 lg:mb-8">
          <div className="flex overflow-x-auto">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center px-3 sm:px-4 lg:px-6 py-3 sm:py-4 font-medium text-xs sm:text-sm whitespace-nowrap transition-colors border-b-2 ${
                    activeTab === tab.id
                      ? "border-indigo-500 text-indigo-600 bg-indigo-50"
                      : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                  }`}
                >
                  <Icon className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">{/* You can render tab-specific content here */}</div>

          {/* Sidebar */}
          <div className="space-y-4 sm:space-y-6">
            {/* Progress Overview */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="px-4 sm:px-6 py-3 sm:py-4 border-b border-gray-100 bg-gray-50">
                <h3 className="text-base sm:text-lg font-semibold text-gray-900 flex items-center">
                  <Activity className="h-4 w-4 sm:h-5 sm:w-5 text-indigo-600 mr-2" />
                  Progress Overview
                </h3>
              </div>
              <div className="p-4 sm:p-6 space-y-3 sm:space-y-4">
                <div>
                  <div className="flex justify-between text-xs sm:text-sm mb-2">
                    <span className="text-gray-600">Attendance</span>
                    <span className="font-semibold text-gray-900">{academicStats.attendance}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-green-500 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${academicStats.attendance}%` }}
                    ></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-xs sm:text-sm mb-2">
                    <span className="text-gray-600">Assignments</span>
                    <span className="font-semibold text-gray-900">
                      {academicStats.completedAssignments}/{academicStats.totalAssignments}
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${(academicStats.completedAssignments / academicStats.totalAssignments) * 100}%` }}
                    ></div>
                  </div>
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
