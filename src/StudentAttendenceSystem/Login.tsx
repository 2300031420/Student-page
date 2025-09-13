import React, { useState } from "react";
import { Eye, EyeOff, User, Lock, BookOpen, AlertCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [studentId, setStudentId] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const navigate = useNavigate();
const API_BASE_URL: string = import.meta.env.VITE_API_BASE_URL;
const handleLogin = async (e: React.FormEvent<HTMLFormElement> | React.MouseEvent<HTMLButtonElement>) => {
  e.preventDefault();
  setIsLoading(true);
  setError("");

  try {
    const response = await fetch(`${API_BASE_URL}/api/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        username: studentId,  // backend expects "username"
        password,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Login failed");
    }

    // Save token in localStorage for later API calls
    localStorage.setItem("token", data.token);

    setIsLoggedIn(true);
    navigate("/student"); // redirect to student dashboard
  } catch (err: any) {
    setError(err.message || "Something went wrong");
  }

  setIsLoading(false);
};

 const handleLogout = () => {
  setIsLoggedIn(false);
  setStudentId("");
  setPassword("");
  setError("");
  localStorage.removeItem("token"); // clear session
};
const fetchProfile = async () => {
  const token = localStorage.getItem("token");
  if (!token) return;

  const response = await fetch(`${API_BASE_URL}/api/portal/me`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await response.json();
  console.log("Profile:", data);
};


  if (isLoggedIn) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-50 flex items-center justify-center px-3 sm:px-4">
        <div className="bg-white rounded-2xl sm:rounded-3xl shadow-xl border border-gray-100 p-6 sm:p-8 max-w-sm sm:max-w-md w-full text-center">
          <div className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
            <User className="h-6 w-6 sm:h-7 sm:w-7 lg:h-8 lg:w-8 text-green-600" />
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-2">Login Successful!</h2>
          <p className="text-sm sm:text-base text-gray-600 mb-4 sm:mb-6">Welcome to your student portal, {studentId}</p>
          <button
            onClick={handleLogout}
            className="w-full bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-700 hover:to-blue-700 text-white font-semibold py-2.5 sm:py-3 px-4 rounded-lg sm:rounded-xl transition-all duration-200 text-sm sm:text-base"
          >
            Logout
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-cyan-50 flex flex-col">
      {/* Header */}
      <div className="w-full bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6 py-3 sm:py-4 flex items-center">
          <BookOpen className="h-6 w-6 sm:h-7 sm:w-7 lg:h-8 lg:w-8 text-indigo-600 mr-2 sm:mr-3" />
          <span className="text-lg sm:text-xl font-semibold text-gray-800">School Student Portal</span>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex items-center justify-center px-3 sm:px-4 lg:px-6 py-8 sm:py-12">
        <div className="w-full max-w-sm sm:max-w-md">
          {/* Login Card */}
          <div className="bg-white rounded-2xl sm:rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
            {/* Card Header */}
            <div className="bg-gradient-to-r from-indigo-600 to-blue-600 px-6 sm:px-8 py-6 sm:py-8 text-center">
              <div className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                <User className="h-6 w-6 sm:h-7 sm:w-7 lg:h-8 lg:w-8 text-white" />
              </div>
              <h1 className="text-xl sm:text-2xl font-bold text-white mb-2">Student Login</h1>
              <p className="text-indigo-100 text-xs sm:text-sm">Access your academic portal</p>
            </div>

            {/* Card Body */}
            <div className="px-6 sm:px-8 py-6 sm:py-8">
              <form onSubmit={handleLogin}>
                {/* Error Message */}
                {error && (
                  <div className="bg-red-50 border border-red-200 rounded-lg p-3 sm:p-4 flex items-start space-x-2 sm:space-x-3 mb-4 sm:mb-6">
                    <AlertCircle className="h-4 w-4 sm:h-5 sm:w-5 text-red-500 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-xs sm:text-sm text-red-800">{error}</p>
                    </div>
                  </div>
                )}

                <div className="space-y-4 sm:space-y-6">
                  {/* Student ID Field */}
                  <div>
                    <label htmlFor="studentId" className="block text-xs sm:text-sm font-medium text-gray-700 mb-1 sm:mb-2">
                      Student ID
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <User className="h-4 w-4 sm:h-5 sm:w-5 text-gray-400" />
                      </div>
                      <input
                        id="studentId"
                        type="text"
                        className="block w-full pl-9 sm:pl-10 pr-3 py-2.5 sm:py-3 border border-gray-300 rounded-lg sm:rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-colors text-sm sm:text-base"
                        value={studentId}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                          setStudentId(e.target.value)
                        }
                        placeholder="Enter your Student ID"
                        required
                        disabled={isLoading}
                      />
                    </div>
                  </div>

                  {/* Password Field */}
                  <div>
                    <label htmlFor="password" className="block text-xs sm:text-sm font-medium text-gray-700 mb-1 sm:mb-2">
                      Password
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Lock className="h-4 w-4 sm:h-5 sm:w-5 text-gray-400" />
                      </div>
                      <input
                        id="password"
                        type={showPassword ? "text" : "password"}
                        className="block w-full pl-9 sm:pl-10 pr-10 sm:pr-12 py-2.5 sm:py-3 border border-gray-300 rounded-lg sm:rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-colors text-sm sm:text-base"
                        value={password}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                          setPassword(e.target.value)
                        }
                        placeholder="Enter your password"
                        required
                        disabled={isLoading}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            handleLogin(e as any);
                          }
                        }}
                      />
                      <button
                        type="button"
                        className="absolute inset-y-0 right-0 pr-3 flex items-center"
                        onClick={() => setShowPassword(!showPassword)}
                        disabled={isLoading}
                      >
                        {showPassword ? (
                          <EyeOff className="h-4 w-4 sm:h-5 sm:w-5 text-gray-400 hover:text-gray-600" />
                        ) : (
                          <Eye className="h-4 w-4 sm:h-5 sm:w-5 text-gray-400 hover:text-gray-600" />
                        )}
                      </button>
                    </div>
                  </div>


                  {/* Login Button */}
                  <button
                    type="button"
                    onClick={(e) => handleLogin(e as any)}
                    disabled={isLoading || !studentId || !password}
                    className="w-full bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-700 hover:to-blue-700 disabled:from-gray-400 disabled:to-gray-500 text-white font-semibold py-2.5 sm:py-3 px-4 rounded-lg sm:rounded-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:cursor-not-allowed text-sm sm:text-base"
                  >
                    {isLoading ? (
                      <div className="flex items-center justify-center">
                        <div className="w-4 h-4 sm:w-5 sm:h-5 border-2 border-white/20 border-t-white rounded-full animate-spin mr-2 sm:mr-3"></div>
                        <span className="text-xs sm:text-sm">Signing in...</span>
                      </div>
                    ) : (
                      "Sign In"
                    )}
                  </button>
                  {/* Teacher Login Button */}
                  <div className="text-center">
                    <button
                      type="button"
                      onClick={() => { window.location.href = "https://sih-admin-seven.vercel.app"; }}
                      className="w-full sm:w-full bg-gradient-to-r from-green-600 to-teal-600 hover:from-green-700 hover:to-teal-700 text-white font-semibold py-2.5 sm:py-3 px-4 sm:px-6 rounded-lg sm:rounded-xl transition-all duration-200 text-sm sm:text-base"
                    >
                      Teacher Login
                    </button>
                  </div>



                  {/* Forgot Password */}
                  <div className="text-center">
                    <button
                      type="button"
                      className="text-xs sm:text-sm text-indigo-600 hover:text-indigo-800 hover:underline transition-colors"
                      onClick={() => alert('Password reset functionality would be implemented here')}
                    >
                      Forgot your password?
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>


          {/* Help Links */}
          <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row justify-center space-y-2 sm:space-y-0 sm:space-x-4 lg:space-x-6 text-xs sm:text-sm text-gray-500">
            <button
              className="hover:text-gray-700 transition-colors"
              onClick={() => alert('Help Center would open here')}
            >
              Help Center
            </button>
            <button
              className="hover:text-gray-700 transition-colors"
              onClick={() => alert('Contact Support would open here')}
            >
              Contact Support
            </button>
            <button
              className="hover:text-gray-700 transition-colors"
              onClick={() => alert('Privacy Policy would open here')}
            >
              Privacy Policy
            </button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-50 border-t py-3 sm:py-4">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6 text-center text-xs sm:text-sm text-gray-500">
          © 2025 School Portal. All rights reserved. | Technical Support: support@university.edu
        </div>
      </footer>
    </div>
  );
}

export default Login;
