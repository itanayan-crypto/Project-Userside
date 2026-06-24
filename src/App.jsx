import { Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';

import AdminLayout from './admin/layouts/AdminLayout';
import RequireAdminAuth from './admin/layouts/RequireAdminAuth';
import AdminLoginPage from './admin/pages/AdminLoginPage';
import AdminSignupPage from './admin/pages/AdminSignupPage';
import DashboardOverview from './admin/pages/DashboardOverview';
import OrdersPage from './admin/pages/OrdersPage';
import AnalyticsPage from './admin/pages/AnalyticsPage';
import NotificationsPage from './admin/pages/NotificationsPage';
import AiRecommendationsPage from './admin/pages/AiRecommendationsPage';
import GroupOrdersPage from './admin/pages/GroupOrdersPage';
import TiffinPage from './admin/pages/TiffinPage';
import HealthFilterPage from './admin/pages/HealthFilterPage';
import CateringPage from './admin/pages/CateringPage';
import SubscriptionsPage from './admin/pages/SubscriptionsPage';
import HyperlocalPage from './admin/pages/HyperlocalPage';
import ProductsPage from './admin/pages/ProductsPage';
import CategoriesPage from './admin/pages/CategoriesPage';
import OffersPage from './admin/pages/OffersPage';
import ReviewsPage from './admin/pages/ReviewsPage';
import ReportsPage from './admin/pages/ReportsPage';
import PayoutsPage from './admin/pages/PayoutsPage';
import StoreSettingsPage from './admin/pages/StoreSettingsPage';
import ProfileSettingsPage from './admin/pages/ProfileSettingsPage';
import HelpPage from './admin/pages/HelpPage';

function App() {
  return (
    <Routes>
      {/* ===== Customer-facing site ===== */}
      <Route path="/" element={<HomePage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/signup" element={<SignupPage />} />

      {/* ===== Admin dashboard ===== */}
      <Route path="/admin/login" element={<AdminLoginPage />} />
      <Route path="/admin/signup" element={<AdminSignupPage />} />
      <Route
        path="/admin"
        element={
          <RequireAdminAuth>
            <AdminLayout />
          </RequireAdminAuth>
        }
      >
        <Route index element={<DashboardOverview />} />
        <Route path="orders" element={<OrdersPage />} />
        <Route path="analytics" element={<AnalyticsPage />} />
        <Route path="notifications" element={<NotificationsPage />} />
        <Route path="ai-recommendations" element={<AiRecommendationsPage />} />
        <Route path="group-orders" element={<GroupOrdersPage />} />
        <Route path="tiffin" element={<TiffinPage />} />
        <Route path="health" element={<HealthFilterPage />} />
        <Route path="catering" element={<CateringPage />} />
        <Route path="subscriptions" element={<SubscriptionsPage />} />
        <Route path="hyperlocal" element={<HyperlocalPage />} />
        <Route path="products" element={<ProductsPage />} />
        <Route path="categories" element={<CategoriesPage />} />
        <Route path="offers" element={<OffersPage />} />
        <Route path="reviews" element={<ReviewsPage />} />
        <Route path="reports" element={<ReportsPage />} />
        <Route path="payouts" element={<PayoutsPage />} />
        <Route path="store-settings" element={<StoreSettingsPage />} />
        <Route path="profile-settings" element={<ProfileSettingsPage />} />
        <Route path="help" element={<HelpPage />} />
      </Route>
    </Routes>
  );
}

export default App;
