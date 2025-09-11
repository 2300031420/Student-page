# Student Portal

A responsive **Student Portal** web application built with **React**, **React Router**, and **Tailwind CSS**. The portal includes a dashboard, attendance tracking, homework management, profile pages, and a mobile-friendly sidebar layout.

---

## Table of Contents

- [Demo](#demo)  
- [Features](#features)  
- [Tech Stack](#tech-stack)  
- [Project Structure](#project-structure)  
- [Getting Started](#getting-started)  
- [Available Scripts](#available-scripts)  
- [License](#license)  

---

## Demo

Include screenshots or GIFs here showing the dashboard, sidebar, and responsive layout.

---

## Features

- Responsive sidebar layout for both desktop and mobile
- Dashboard with quick stats: attendance, homework, average grade
- Daily schedule and subject performance visualization
- Recent assignments with priority and status indicators
- Announcements section
- Profile page navigation
- Mobile-first design with sidebar toggle
- Logout functionality
- Routing via `react-router-dom`
- Icons powered by [Lucide React](https://lucide.dev/)

---

## Tech Stack

- **Frontend:** React, React Router DOM, Tailwind CSS, Lucide React
- **State Management:** React `useState`, `useEffect`
- **Routing:** React Router v6 with `Outlet` for nested routes
- **Styling:** Tailwind CSS (responsive and utility-first)
- **Icons:** Lucide React

---

## Project Structure

student-portal/
│
├─ public/
│ └─ index.html
│
├─ src/
│ ├─ components/ # Reusable UI components
│ ├─ layouts/ # Layouts (StudentLayout, Dashboard)
│ ├─ pages/ # Pages (Dashboard, Attendance, Homework, Profile)
│ ├─ App.tsx # Main app with routes
│ ├─ index.tsx # React entry point
│ └─ styles/ # Tailwind customizations
│
├─ package.json
├─ tailwind.config.js
└─ README.md

---

## Getting Started

### Prerequisites

- Node.js >= 18
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/2300031420/student-portal.git
cd student-portal

# Install dependencies
npm install
# or
yarn install
npm run dev


