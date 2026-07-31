import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import MissionPlanner from './pages/MissionPlanner';
import MissionDetails from './pages/MissionDetails';
import Auth from './pages/Auth';
import { useAuthStore } from './store/authStore';

function App() {
  const { isAuthenticated, initialize } = useAuthStore();

  useEffect(() => {
    initialize();
  }, [initialize]);

  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        {isAuthenticated && <Navbar />}
        <Routes>
          <Route path="/auth" element={isAuthenticated ? <Navigate to="/" /> : <Auth />} />
          <Route path="/" element={isAuthenticated ? <Dashboard /> : <Navigate to="/auth" />} />
          <Route path="/missions" element={isAuthenticated ? <MissionPlanner /> : <Navigate to="/auth" />} />
          <Route path="/mission/:id" element={isAuthenticated ? <MissionDetails /> : <Navigate to="/auth" />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
