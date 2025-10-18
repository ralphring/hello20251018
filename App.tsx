import { Routes, Route } from "react-router-dom";
import Home from "@/pages/Home";
import VideoPlayer from "@/pages/VideoPlayer";
import { useState } from "react";
import { AuthContext } from '@/contexts/authContext';
import { useTheme } from '@/hooks/useTheme';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const { theme, toggleTheme } = useTheme();

  const logout = () => {
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider
      value={{ isAuthenticated, setIsAuthenticated, logout }}
    >
      <div className={`min-h-screen ${theme === 'dark' ? 'bg-gray-900 text-white' : 'bg-gray-50 text-gray-900'} transition-colors duration-300`}>
        <Routes>
          <Route path="/" element={<Home toggleTheme={toggleTheme} theme={theme} />} />
          <Route path="/video/:id" element={<VideoPlayer />} />
        </Routes>
      </div>
    </AuthContext.Provider>
  );
}
