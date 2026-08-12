import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';

// Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';
import { ToastContainer } from './components/Toast';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import Login from './pages/Login';
import Register from './pages/Register';
import InternshipListing from './pages/InternshipListing';
import InternshipDetails from './pages/InternshipDetails';
import NotFound from './pages/NotFound';

// Student Protected Pages
import StudentDashboard from './pages/StudentDashboard';
import StudentProfile from './pages/StudentProfile';
import SavedInternships from './pages/SavedInternships';
import AppliedInternships from './pages/AppliedInternships';

// Company Protected Pages
import CompanyDashboard from './pages/CompanyDashboard';
import CompanyProfile from './pages/CompanyProfile';

// Admin Protected Pages
import AdminDashboard from './pages/AdminDashboard';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-darkbg-main transition-colors duration-200">
          <Navbar />
          
          <div className="flex-1 flex flex-col">
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/internships" element={<InternshipListing />} />
              <Route path="/internships/:id" element={<InternshipDetails />} />

              {/* Student Protected Routes */}
              <Route 
                path="/student-dashboard" 
                element={
                  <ProtectedRoute allowedRoles={['Student']}>
                    <StudentDashboard />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/student-profile" 
                element={
                  <ProtectedRoute allowedRoles={['Student']}>
                    <StudentProfile />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/saved-internships" 
                element={
                  <ProtectedRoute allowedRoles={['Student']}>
                    <SavedInternships />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/applied-internships" 
                element={
                  <ProtectedRoute allowedRoles={['Student']}>
                    <AppliedInternships />
                  </ProtectedRoute>
                } 
              />

              {/* Company Protected Routes */}
              <Route 
                path="/company-dashboard" 
                element={
                  <ProtectedRoute allowedRoles={['Company']}>
                    <CompanyDashboard />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/company-profile" 
                element={
                  <ProtectedRoute allowedRoles={['Company']}>
                    <CompanyProfile />
                  </ProtectedRoute>
                } 
              />

              {/* Admin Protected Routes */}
              <Route 
                path="/admin-dashboard" 
                element={
                  <ProtectedRoute allowedRoles={['Admin']}>
                    <AdminDashboard />
                  </ProtectedRoute>
                } 
              />

              {/* Fallback 404 Route */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </div>

          <Footer />
          <ToastContainer />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
