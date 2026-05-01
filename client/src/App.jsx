import { Route, Routes, Link, Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import FeedPage from './pages/FeedPage';
import UploadPage from './pages/UploadPage';
import VideoPlayer from './components/VideoPlayer';

function App() {
  const token = useSelector((state) => state.auth.token);
  const requiresAuth = (element) => (token ? element : <Navigate to="/login" replace />);

  return (
    <div className="app-shell">
      <header className="topbar">
        <Link to="/">StreamForge</Link>
        <nav>
          <Link to="/">Feed</Link>
          <Link to="/upload">Upload</Link>
        </nav>
      </header>
      <main>
        <Routes>
          <Route path="/" element={requiresAuth(<FeedPage />)} />
          <Route path="/upload" element={requiresAuth(<UploadPage />)} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/video/:id" element={requiresAuth(<VideoPlayer />)} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
