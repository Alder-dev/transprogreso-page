import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

import HomePage from './pages/HomePage';
import SobreNosotrosPage from './pages/SobreNosotrosPage';
import PasajesPage from './pages/PasajesPage';
import HorariosPage from './pages/HorariosPage';
import MisViajesPage from './pages/MisViajesPage';
import ContactoPage from './pages/ContactoPage';
import LoginPage from './pages/LoginPage';
import RegistroPage from './pages/RegistroPage';
import SeleccionAsientosPage from './pages/SeleccionAsientosPage';
import DatosPasajeroPage from './pages/DatosPasajeroPage';
import MetodoPagoPage from './pages/MetodoPagoPage';
import ConfirmacionPage from './pages/ConfirmacionPage';

// Auth pages don't show the main navbar/footer
const AUTH_PATHS = ['/login', '/registro'];

function Layout() {
  const location = useLocation();
  const isAuth = AUTH_PATHS.includes(location.pathname);

  return (
    <div className="flex flex-col min-h-screen">
      {!isAuth && <Navbar />}
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/sobre-nosotros" element={<SobreNosotrosPage />} />
          <Route path="/pasajes" element={<PasajesPage />} />
          <Route path="/horarios" element={<HorariosPage />} />
          <Route path="/mis-viajes" element={<MisViajesPage />} />
          <Route path="/contacto" element={<ContactoPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/registro" element={<RegistroPage />} />
          <Route path="/seleccion-asientos" element={<SeleccionAsientosPage />} />
          <Route path="/datos-pasajero" element={<DatosPasajeroPage />} />
          <Route path="/metodo-pago" element={<MetodoPagoPage />} />
          <Route path="/confirmacion" element={<ConfirmacionPage />} />
        </Routes>
      </main>
      {!isAuth && <Footer />}
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <Layout />
    </Router>
  );
}
