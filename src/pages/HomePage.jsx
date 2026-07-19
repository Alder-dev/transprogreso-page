import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { MapPin, Navigation, Calendar, Search, Clock, Bus, ChevronRight } from 'lucide-react';
import CTASection from '../components/CTASection';

const rutas = [
  {
    id: 1,
    origen: 'Quibdó',
    destino: 'Istmina',
    duracion: '1h 45m',
    precio: '$35.000',
    tipo: 'Transporte Terrestre',
    img: 'https://images.unsplash.com/photo-1551632436-cbf8dd35adfa?w=400&h=250&fit=crop&q=80',
  },
  {
    id: 2,
    origen: 'Quibdó',
    destino: 'Condoto',
    duracion: '2h 30m',
    precio: '$45.000',
    tipo: 'Transporte Terrestre',
    img: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=250&fit=crop&q=80',
  },
  {
    id: 3,
    origen: 'Quibdó',
    destino: 'Tadó',
    duracion: '3h 15m',
    precio: '$40.000',
    tipo: 'Transporte Terrestre',
    img: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=400&h=250&fit=crop&q=80',
  },
];

export default function HomePage() {
  const navigate = useNavigate();
  const [origen, setOrigen] = useState('Quibdó');
  const [destino, setDestino] = useState('Istmina');
  const [fecha, setFecha] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(`/horarios?origen=${origen}&destino=${destino}&fecha=${fecha}`);
  };

  return (
    <div>
      {/* Hero */}
      <section
        className="relative min-h-[520px] flex items-center justify-center text-white"
        style={{
          backgroundImage: `url('/recursos/hero-bg.png')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 text-center px-4 w-full max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-black mb-3 drop-shadow-lg">
            Explora el Chocó a un clic
          </h1>
          <p className="text-lg text-blue-100 mb-10 drop-shadow">
            Tu conexión directa con Quibdó, Istmina y todo el departamento.
          </p>

          {/* Search bar */}
          <form
            onSubmit={handleSearch}
            className="bg-white rounded-2xl p-4 md:p-5 shadow-2xl flex flex-col md:flex-row gap-3 items-end"
          >
            <div className="flex-1">
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1 text-left">
                Origen
              </label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  id="search-origen"
                  type="text"
                  value={origen}
                  onChange={(e) => setOrigen(e.target.value)}
                  placeholder="Ciudad de origen"
                  className="w-full pl-9 pr-3 py-3 text-sm text-gray-800 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
            <div className="flex-1">
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1 text-left">
                Destino
              </label>
              <div className="relative">
                <Navigation className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  id="search-destino"
                  type="text"
                  value={destino}
                  onChange={(e) => setDestino(e.target.value)}
                  placeholder="Ciudad de destino"
                  className="w-full pl-9 pr-3 py-3 text-sm text-gray-800 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
            <div className="flex-1">
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1 text-left">
                Fecha
              </label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  id="search-fecha"
                  type="date"
                  value={fecha}
                  onChange={(e) => setFecha(e.target.value)}
                  className="w-full pl-9 pr-3 py-3 text-sm text-gray-800 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
            <button
              type="submit"
              id="search-submit"
              className="bg-blue-700 hover:bg-blue-800 text-white font-semibold px-8 py-3 rounded-xl flex items-center gap-2 transition-all whitespace-nowrap"
            >
              <Search className="w-4 h-4" />
              Buscar Viajes
            </button>
          </form>
        </div>
      </section>

      {/* Rutas Populares */}
      <section className="py-16 px-4 max-w-7xl mx-auto">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Rutas Populares</h2>
            <p className="text-gray-500 text-sm mt-1">Los destinos más visitados esta semana</p>
          </div>
          <span className="text-xs border border-gray-200 text-gray-600 rounded-full px-4 py-1.5 font-medium">
            Terrestre
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {rutas.map((ruta) => (
            <div key={ruta.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden hover:shadow-md transition-shadow">
              <div className="relative">
                <img
                  src={ruta.img}
                  alt={`${ruta.origen} a ${ruta.destino}`}
                  className="w-full h-48 object-cover"
                />
                <span className="absolute top-3 left-3 bg-black/60 text-white text-xs px-2.5 py-1 rounded-full flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {ruta.duracion}
                </span>
              </div>
              <div className="p-4">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="font-bold text-gray-900">
                      {ruta.origen} → {ruta.destino}
                    </h3>
                    <p className="text-xs text-gray-500 flex items-center gap-1 mt-0.5">
                      <Bus className="w-3 h-3" />
                      {ruta.tipo}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-gray-400 uppercase tracking-wide">Desde</p>
                    <p className="text-lg font-bold text-blue-700">{ruta.precio}</p>
                  </div>
                </div>
                <Link
                  to={`/horarios?origen=${ruta.origen}&destino=${ruta.destino}`}
                  id={`ver-horarios-${ruta.id}`}
                  className="mt-2 w-full border-2 border-blue-700 text-blue-700 hover:bg-blue-700 hover:text-white font-semibold py-2.5 rounded-xl text-sm transition-all flex items-center justify-center gap-1"
                >
                  Ver Horarios
                  <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <CTASection />
    </div>
  );
}
