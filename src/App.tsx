import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import { mockMode } from './api/mode';
import FeedPage from './pages/FeedPage';
import TilesPage from './pages/TilesPage';
import AddPage from './pages/AddPage';
import LoginPage from './pages/LoginPage';
import { useAppSelector } from './store/hooks';
import type { ReactNode } from 'react';

function ProtectedRoute({ children }: { children: ReactNode }) {
  const authenticated = useAppSelector((state) => state.auth.isAuthenticated);
  return authenticated ? <>{children}</> : <Navigate to="/login" replace />;
}
export default function App() {
  return <HashRouter><main className="phone-shell"><Routes>
    <Route path="/" element={<Navigate to="/tiles" replace />} />
    <Route path="/tiles" element={<TilesPage />} />
    <Route path="/feed" element={<FeedPage />} />
    <Route path="/feed/:id" element={<FeedPage />} />
    <Route path="/login" element={mockMode ? <Navigate to="/tiles" replace /> : <LoginPage />} />
    <Route path="/add" element={<ProtectedRoute><AddPage /></ProtectedRoute>} />
    <Route path="*" element={<Navigate to="/tiles" replace />} />
  </Routes></main></HashRouter>;
}
