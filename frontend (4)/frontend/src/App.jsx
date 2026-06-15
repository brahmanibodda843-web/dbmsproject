import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Navbar from "./components/Navbar";

import Login from "./pages/Login";

import Register from "./pages/Register";

import Topics from "./pages/Topics";

import Dashboard from "./pages/Dashboard";

import Admin from "./pages/Admin";

import UserDetails from "./pages/UserDetails";



export default function App() {

  return (

    <BrowserRouter>

      {/* Universal Navigation Hub stays active across views */}

      <Navbar />



      <Routes>

        {/* Core Authentication Routes */}

        <Route path="/" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route path="/details" element={<UserDetails />} />

        

        {/* FIX: If browser navigates to /role after login, securely pipe them straight into the User Panel */}

        <Route path="/role" element={<Navigate to="/topics" replace />} />

        

        {/* Core Student Portal Workspace View (Courses, Quizzes, Progress Portal Grid) */}

        <Route path="/topics" element={<Topics />} />

        

        {/* Unchanged Administrative View Ports */}

        <Route path="/dashboard" element={<Dashboard />} />

        <Route path="/admin" element={<Admin />} />

        

        {/* Fallback Catch-All Route for non-matching URLs */}

        <Route path="*" element={<Navigate to="/" replace />} />

      </Routes>

    </BrowserRouter>

  );

}

