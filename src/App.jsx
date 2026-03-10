import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

// Layouts
import DashboardLayout from './layouts/DashboardLayout';

// Pages
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import OnboardingPage from './pages/OnboardingPage';
import DashboardHome from './pages/DashboardHome';
import SimuladorPage from './pages/SimuladorPage';
import ResultadosPage from './pages/ResultadosPage';
import EstadisticasPage from './pages/EstadisticasPage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Landing Page renders at root */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/onboarding" element={<OnboardingPage />} />

        {/* Dashboard Routes wrapped in the specific Layout */}
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<DashboardHome />} />
          <Route path="resultados/:examId" element={<ResultadosPage />} />
          <Route path="estadisticas" element={<EstadisticasPage />} />
          {/* Mock placeholders for other sections */}
          <Route path="configuracion" element={<div style={{padding: '3rem'}}><h2>Configuración en construcción...</h2></div>} />
        </Route>

        {/* Simulator Route: Independent, full-screen, no header/sidebar */}
        <Route path="/simulador/:examId" element={<SimuladorPage />} />
      </Routes>
    </BrowserRouter>
  );
}
