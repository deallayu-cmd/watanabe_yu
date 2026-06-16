import React, { useState, useEffect } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import AdminLogin from './AdminLogin';
import AdminDashboard from './AdminDashboard';

export default function Admin() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('admin_token');
    if (token) {
      fetch('http://localhost:3002/api/verify', {
        headers: { 'Authorization': `Bearer ${token}` }
      })
      .then(res => res.json())
      .then(data => {
        if (data.valid) {
          setIsAuthenticated(true);
        } else {
          localStorage.removeItem('admin_token');
          navigate('/admin/login');
        }
      })
      .catch(() => {
        localStorage.removeItem('admin_token');
        navigate('/admin/login');
      })
      .finally(() => setIsLoading(false));
    } else {
      setIsLoading(false);
      navigate('/admin/login');
    }
  }, [navigate]);

  if (isLoading) {
    return <div className="min-h-screen flex items-center justify-center bg-base text-primary">読み込み中...</div>;
  }

  return (
    <Routes>
      <Route path="/login" element={<AdminLogin setIsAuthenticated={setIsAuthenticated} />} />
      <Route path="/*" element={isAuthenticated ? <AdminDashboard /> : <AdminLogin setIsAuthenticated={setIsAuthenticated} />} />
    </Routes>
  );
}
