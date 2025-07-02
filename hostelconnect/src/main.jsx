/* src/main.jsx */
import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import App from './App.jsx';
import './index.css';

import { AuthProvider } from './context/AuthContext.jsx';
import { BookingProvider } from './context/BookingContext.jsx';
import { FavoritesProvider } from './context/FavoritesContext.jsx';
// --- 1. Import our new HostelsProvider ---
import { HostelsProvider } from './context/HostelsContext.jsx';

// --- Import the ProtectedRoute guard ---
import ProtectedRoute from './components/guards/ProtectedRoute.jsx';

// --- Page Imports ---
import HomePage from './pages/HomePage.jsx';
import NotificationsPage from './pages/NotificationsPage.jsx';
import ListHostelPage from './pages/ListHostelPage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import SignupPage from './pages/SignupPage.jsx'; 
import HostelDetailsPage from './pages/HostelDetailsPage.jsx'; 
import SearchResultsPage from './pages/SearchResultsPage.jsx';
import DashboardLayout from './components/DashboardLayout/DashboardLayout.jsx';
import OwnerOverviewPage from './pages/owner/OwnerOverviewPage.jsx';
import MyHostelsPage from './pages/owner/MyHostelsPage.jsx';
import BookingRequestsPage from './pages/owner/BookingRequestsPage.jsx';
import OwnerProfilePage from './pages/owner/OwnerProfilePage.jsx';
import StudentDashboardLayout from './components/StudentDashboardLayout/StudentDashboardLayout.jsx';
import StudentMyBookingsPage from './pages/student/StudentMyBookingsPage.jsx';
import StudentMyFavoritesPage from './pages/student/StudentMyFavoritesPage.jsx';
import StudentProfilePage from './pages/student/StudentProfilePage.jsx';
import AdminDashboardLayout from './components/AdminDashboardLayout/AdminDashboardLayout.jsx';
import ManageUsersPage from './pages/admin/ManageUsersPage.jsx';
import ManageHostelsPage from './pages/admin/ManageHostelsPage.jsx';


ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AuthProvider>
      <BookingProvider>
        <FavoritesProvider>
          {/* 2. Wrap the BrowserRouter with our new HostelsProvider */}
          <HostelsProvider>
            <BrowserRouter>
              <Routes>
                {/* --- Public-facing Routes --- */}
                <Route path="/" element={<App />}>
                  <Route index element={<HomePage />} />
                  <Route path="login" element={<LoginPage />} />
                  <Route path="signup" element={<SignupPage />} />
                  <Route path="hostel/:id" element={<HostelDetailsPage />} />
                  <Route path="search" element={<SearchResultsPage />} />
                </Route>

                {/* --- Protected Routes --- */}
                <Route element={<ProtectedRoute />}>
                  <Route path="/" element={<App />}>
                    <Route path="notifications" element={<NotificationsPage />} />
                    <Route path="list-your-hostel" element={<ListHostelPage />} />
                  </Route>
                  <Route path="/student/dashboard" element={<StudentDashboardLayout />}>
                      <Route path="my-bookings" element={<StudentMyBookingsPage />} />
                      <Route path="my-favorites" element={<StudentMyFavoritesPage />} />
                      <Route path="profile" element={<StudentProfilePage />} />
                  </Route>
                  <Route path="/owner/dashboard" element={<DashboardLayout />}>
                      <Route path="overview" element={<OwnerOverviewPage />} />
                      <Route path="my-hostels" element={<MyHostelsPage />} />
                      <Route path="booking-requests" element={<BookingRequestsPage />} />
                      <Route path="profile" element={<OwnerProfilePage />} />
                  </Route>
                  <Route path="/admin/dashboard" element={<AdminDashboardLayout />}>
                      <Route path="manage-users" element={<ManageUsersPage />} />
                      <Route path="manage-hostels" element={<ManageHostelsPage />} />
                  </Route>
                </Route>
              </Routes>
            </BrowserRouter>
          </HostelsProvider>
        </FavoritesProvider>
      </BookingProvider>
    </AuthProvider>
  </React.StrictMode>,
);
