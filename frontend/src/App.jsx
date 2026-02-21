import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

// --- Public Pages ---
import HomePage from './pages/HomePage';
import ContactPage from './pages/ContactPage';
import HouseDetailPage from './pages/HouseDetailPage';
import RepairPage from './pages/RepairPage';
import EvaluationPage from './pages/EvaluationPage';
import ConstructionPage from './pages/ConstructionPage';
import RenovatePage from './pages/RenovatePage';
import AboutSection from './pages/AboutSection';
import HouseCatalogPage from './pages/HouseCatalogPage';
import PortfolioPage from './pages/PortfolioPage';
import FAQPage from './pages/FAQPage';
import MyRequestsPage from './pages/MyRequestsPage';

// --- Auth ---
import Login from "./pages/Login";
import ProtectedRoute from './components/protected/ProtectedRoute';

// --- Admin ---
import AdminLayout from './components/admin/AdminLayout';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminContent from './pages/admin/AdminContent';
import AdminHouseModels from './pages/admin/AdminHouseModels';
import AdminRequests from './pages/admin/AdminRequests';
import AdminUsers from './pages/admin/AdminUsers';
import AdminTestimonials from './pages/admin/AdminTestimonials';
import AdminPortfolio from './pages/admin/AdminPortfolio';
import AdminFAQ from './pages/admin/AdminFAQ';

// --- Global UI ---
import FloatingContact from './components/common/FloatingContact';

function App() {
  return (
    <BrowserRouter>
      <FloatingContact />
      <Routes>
        {/* Public */}
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutSection />} />
        <Route path="/repair" element={<RepairPage />} />
        <Route path="/evaluation" element={<EvaluationPage />} />
        <Route path="/construction" element={<ConstructionPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/renovate" element={<RenovatePage />} />
        <Route path="/house-model/:id" element={<HouseDetailPage />} />
        <Route path="/houses" element={<HouseCatalogPage />} />
        <Route path="/portfolio" element={<PortfolioPage />} />
        <Route path="/faq" element={<FAQPage />} />
        <Route path="/my-requests" element={<MyRequestsPage />} />

        {/* Auth */}
        <Route path="/login" element={<Login />} />

        {/* Admin */}
        <Route path="/admin" element={<ProtectedRoute roleRequired="admin"><AdminLayout /></ProtectedRoute>}>
          <Route index element={<AdminDashboard />} />
          <Route path="requests" element={<AdminRequests />} />
          <Route path="houses" element={<AdminHouseModels />} />
          <Route path="testimonials" element={<AdminTestimonials />} />
          <Route path="portfolio" element={<AdminPortfolio />} />
          <Route path="faq" element={<AdminFAQ />} />
          <Route path="users" element={<AdminUsers />} />
          <Route path="about" element={<AdminContent />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;