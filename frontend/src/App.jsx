import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import JobsPage from './pages/JobsPage';
import JobDetailPage from './pages/JobDetailPage';
import ProtectedRoute from './components/ProtectedRoute';
import CandidateDashboardPage from './pages/CandidateDashboardPage';
import EmployerDashboardPage from './pages/EmployerDashboardPage';
import JobApplicationsPage from './pages/JobApplicationsPage'; // 1. Import the new page
import './App.css';

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<HomePage />} />
          <Route path="/jobs" element={<JobsPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/job/:id" element={<JobDetailPage />} />

          {/* Protected Routes */}
          <Route 
            path="/dashboard/candidate" 
            element={
              <ProtectedRoute>
                <CandidateDashboardPage />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/dashboard/employer" 
            element={
              <ProtectedRoute>
                <EmployerDashboardPage />
              </ProtectedRoute>
            } 
          />
          {/* 2. Add the new protected route */}
          <Route 
            path="/dashboard/job/:id/applications" 
            element={
              <ProtectedRoute>
                <JobApplicationsPage />
              </ProtectedRoute>
            } 
          />
        </Routes>
      </main>
    </>
  );
}

export default App;