import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { DashboardLayout } from './layouts/DashboardLayout';
import { Login } from './pages/Login';
import { Dashboard } from './pages/Dashboard';
import Registration from './pages/Registration';
import { GuestList } from './pages/GuestList';

// Simple placeholder page for routes that aren't fully built yet
const Placeholder = ({ title }) => (
  <div className="flex items-center justify-center h-full p-8 text-slate-500">
    <div className="text-center">
      <h2 className="text-2xl font-bold text-slate-700 mb-2">{title}</h2>
      <p>This page is currently under development.</p>
    </div>
  </div>
);

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          
          <Route path="/" element={<DashboardLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="registration" element={<Registration />} />
            <Route path="guests" element={<GuestList />} />
            <Route path="settings" element={<Placeholder title="Settings" />} />
          </Route>

          {/* Fallback route */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
