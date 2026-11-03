import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import FeedPage from './pages/FeedPage';
import TilesPage from './pages/TilesPage';
import AddPage from './pages/AddPage';


export default function App() {
  return (
    <HashRouter>
      <main className="phone-shell">
        <Routes>
          <Route path="/" element={<Navigate to="/tiles" replace />} />
          <Route path="/tiles" element={<TilesPage />} />
          <Route path="/feed" element={<FeedPage />} />
          <Route path="/feed/:id" element={<FeedPage />} />
          <Route path="*" element={<Navigate to="/tiles" replace />} />
          <Route path="/add" element={<AddPage />} /> {/* 👈 Новый маршрут */}
        </Routes>
      </main>
    </HashRouter>
  );
}
