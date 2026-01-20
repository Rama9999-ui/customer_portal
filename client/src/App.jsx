import { Routes, Route, Navigate } from 'react-router-dom';
import { MainLayout } from '@components/Layout';
import { AuthProvider, useAuth } from '@contexts/AuthContext';
import { SpaceProvider } from '@contexts/SpaceContext';
import { PageProvider } from '@contexts/PageContext';
import { DocumentProvider } from '@contexts/DocumentContext';
import {
  Home,
  SpaceView,
  PageView,
  PageEdit,
  Documents,
  KPIDashboard,
  Login,
} from '@pages';

/**
 * Protected Route Component
 */
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return null; // Or a loading spinner
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

/**
 * App Routes
 */
const AppRoutes = () => {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/login" element={<Login />} />

      {/* Protected Routes */}
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <MainLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Home />} />
        
        {/* Spaces */}
        <Route path="spaces/:spaceId" element={<SpaceView />} />
        
        {/* Pages */}
        <Route path="pages/:pageId" element={<PageView />} />
        <Route path="pages/:pageId/edit" element={<PageEdit />} />
        <Route path="create/page" element={<PageEdit />} />
        
        {/* Documents */}
        <Route path="documents" element={<Documents />} />
        <Route path="documents/:type" element={<Documents />} />
        
        {/* KPI Dashboard */}
        <Route path="kpi-dashboard" element={<KPIDashboard />} />
        
        {/* Recent & Favorites */}
        <Route path="recent" element={<Home />} />
        <Route path="favorites" element={<Home />} />
        
        {/* Search */}
        <Route path="search" element={<Home />} />
        
        {/* Admin */}
        <Route path="admin" element={<Home />} />
        <Route path="settings" element={<Home />} />
        <Route path="profile" element={<Home />} />
      </Route>

      {/* Catch all */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

/**
 * Main App Component
 */
const App = () => {
  return (
    <AuthProvider>
      <SpaceProvider>
        <PageProvider>
          <DocumentProvider>
            <AppRoutes />
          </DocumentProvider>
        </PageProvider>
      </SpaceProvider>
    </AuthProvider>
  );
};

export default App;
