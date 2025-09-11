import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import "./index.css";

import Login from "./StudentAttendenceSystem/Login";
import StudentLayout from "./StudentAttendenceSystem/StudentLayout";
import Dashboard from "./StudentAttendenceSystem/Dashboard";
import Student from "./StudentAttendenceSystem/Student";
import Homework from "./StudentAttendenceSystem/Homework";
import Profile from "./StudentAttendenceSystem/Profile";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        {/* Default route → Login page */}
        <Route path="/" element={<Login />} />

        {/* Student portal */}
        <Route path="/student" element={<StudentLayout />}>
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="attendance" element={<Student />} />
          <Route path="homework" element={<Homework />} />
          <Route path="profile" element={<Profile />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>
);
