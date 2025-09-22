import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import App from './App.jsx';
import './index.css';

// --- CONTEXT PROVIDERS ---
import { AuthProvider } from './context/AuthContext.jsx';
import { BookingProvider } from './context/BookingContext.jsx';
import { FavoritesProvider } from './context/FavoritesContext.jsx';
import { CartProvider } from './context/CartContext.jsx';

// --- GUARDS & LAYOUTS ---
import ProtectedRoute from './components/guards/ProtectedRoute.jsx';
import SupplierDashboardLayout from "./components/DashboardLayout/DashboardLayout.jsx";
import CustomerDashboardLayout from "./components/CustomerDashboardLayout/CustomerDashboardLayout.jsx";
import AdminDashboardLayout from './components/AdminDashboardLayout/AdminDashboardLayout.jsx';

// --- GENERAL PAGES ---
import HomePage from './pages/HomePage.jsx';
import NotificationsPage from './pages/NotificationsPage.jsx';
import ListServicePage from "./pages/ListServicePage.jsx";
import LoginPage from './pages/LoginPage.jsx';
import SignupPage from './pages/SignupPage.jsx'; 
import SupplierDetailPage from './pages/SupplierDetailPage.jsx'; 
import SearchResultsPage from './pages/SearchResultsPage.jsx';
import MarketplacePage from './pages/MarketplacePage.jsx';
import ProductDetailPage from './pages/ProductDetailPage.jsx';
import CartPage from './pages/CartPage.jsx';
import CheckoutPage from './pages/CheckoutPage.jsx';
import OrderConfirmationPage from './pages/OrderConfirmationPage.jsx';

// --- SUPPLIER PAGES ---
import SupplierOverviewPage from './pages/supplier/SupplierOverviewPage.jsx';
import MyListingsPage from './pages/supplier/MyListingsPage.jsx';
import BookingRequestsPage from './pages/supplier/BookingRequestsPage.jsx';
import SupplierProfilePage from './pages/supplier/SupplierProfilePage.jsx';

// --- CUSTOMER PAGES ---
import CustomerMyBookingsPage from './pages/customer/CustomerMyBookingsPage.jsx';
import CustomerMyFavoritesPage from './pages/customer/CustomerMyFavoritesPage.jsx';
import CustomerProfilePage from "./pages/customer/CustomerProfilePage.jsx";

// --- ADMIN PAGES ---
import ManageUsersPage from './pages/admin/ManageUsersPage.jsx';
import ManageListingsPage from './pages/admin/ManageListingsPage.jsx';
import AdminDashboardOverview from './pages/admin/AdminDashboardOverview.jsx';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AuthProvider>
      <BookingProvider>
        <FavoritesProvider>
            <CartProvider>
            <BrowserRouter>
              <Routes>
                {/* --- PUBLIC ROUTES --- */}
                <Route path="/" element={<App />}>
                  <Route index element={<HomePage />} />
                  <Route path="login" element={<LoginPage />} />
                  <Route path="signup" element={<SignupPage />} />
                  <Route path="supplier/:id" element={<SupplierDetailPage />} />
                  <Route path="search" element={<SearchResultsPage />} />
                  <Route path="marketplace" element={<MarketplacePage />} />
                  <Route path="product/:id" element={<ProductDetailPage />} />
                  <Route path="cart" element={<CartPage />} />
                  <Route path="order-confirmation" element={<OrderConfirmationPage />} />
                </Route>

                {/* --- PROTECTED ROUTES (LOGGED IN USERS) --- */}
                <Route element={<ProtectedRoute />}>
                  <Route path="/" element={<App />}>
                    <Route path="notifications" element={<NotificationsPage />} />
                    <Route path="list-your-service" element={<ListServicePage />} />
                    <Route path="checkout" element={<CheckoutPage />} />
                  </Route>

                  {/* CUSTOMER DASHBOARD ROUTES */}
                  <Route path="/customer/dashboard" element={<CustomerDashboardLayout />}>
                      <Route path="my-bookings" element={<CustomerMyBookingsPage />} />
                      <Route path="my-favorites" element={<CustomerMyFavoritesPage />} />
                     <Route path="profile" element={<CustomerProfilePage />} />
                  </Route>

                  {/* SUPPLIER DASHBOARD ROUTES (CORRECTED) */}
                  <Route path="/supplier/dashboard" element={<SupplierDashboardLayout />}>
                      <Route path="overview" element={<SupplierOverviewPage />} />
                      <Route path="my-listings" element={<MyListingsPage />} />
                      <Route path="booking-requests" element={<BookingRequestsPage />} />
                      <Route path="profile" element={<SupplierProfilePage />} />
                  </Route>
                  
                  {/* ADMIN DASHBOARD ROUTES */}
                  <Route path="/admin/dashboard" element={<AdminDashboardLayout />}>
                      <Route path="overview" element={<AdminDashboardOverview />} />
                      <Route path="manage-users" element={<ManageUsersPage />} />
                      <Route path="manage-listings" element={<ManageListingsPage />} />
                  </Route>
                </Route>
              </Routes>
            </BrowserRouter>
            </CartProvider>
        </FavoritesProvider>
      </BookingProvider>
    </AuthProvider>
  </React.StrictMode>,
);