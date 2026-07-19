import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { MapPin, Navigation, Calendar, Search, Clock, Bus, Filter } from 'lucide-react';
import CTASection from '../components/CTASection';

const todasLasRutas = [
  { id: 1, origen: 'Quibdó', destino: 'Istmina', duracion: '1h 45m', precio: '$35.000', tipo: 'Transporte Terrestre', img: 'https://images.unsplash.com/photo-1551632436-cbf8dd35adfa?w=400&h=250&fit=crop&q=80' },
  { id: 2, origen: 'Quibdó', destino: 'Condoto', duracion: '2h 30m', precio: '$45.000', tipo: 'Transporte Terrestre', img: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=250&fit=crop&q=80' },
  { id: 3, origen: 'Quibdó', destino: 'Tadó', duracion: '3h 15m', precio: '$40.000', tipo: 'Transporte Terrestre', img: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=400&h=250&fit=crop&q=80' },
  { id: 4, origen: 'Quibdó', destino: 'Cantón del San Pablo', duracion: '1h 45m', precio: '$35.000', tipo: 'Transporte Terrestre', img: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?w=400&h=250&fit=crop&q=80' },
  { id: 5, origen: 'Quibdó', destino: 'Acandí', duracion: '2h 30m', precio: '$45.000', tipo: 'Transporte Terrestre', img: 'https://images.unsplash.com/photo-1559494007-9f5847c49d94?w=400&h=250&fit=crop&q=80' },
  { id: 6, origen: 'Quibdó', destino: 'Rio Quito', duracion: '3h 15m', precio: '$40.000', tipo: 'Transporte Terrestre', img: 'https://images.unsplash.com/photo-1475924156734-496f6cac6ec1?w=400&h=250&fit=crop&q=80' },
  { id: 7, origen: 'Quibdó', destino: 'Bagadó', duracion: '1h 45m', precio: '$35.000', tipo: 'Transporte Terrestre', img: 'https://images.unsplash.com/photo-1504893524553-b855bce32c67?w=400&h=250&fit=crop&q=80' },
  { id: 8, origen: 'Quibdó', destino: 'Medio Atrato', duracion: '2h 30m', precio: '$45.000', tipo: 'Transporte Terrestre', img: 'https://images.unsplash.com/photo-1468581264429-2548ef9eb732?w=400&h=250&fit=crop&q=80' },
  { id: 9, origen: 'Quibdó', destino: 'Puerto Meluk', duracion: '3h 15m', precio: '$40.000', tipo: 'Transporte Terrestre', img: 'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?w=400&h=250&fit=crop&q=80' },
];

export default function PasajesPage() {
  const navigate = useNavigate();
  const [origen, setOrigen] = useState('Quibdó');
  const [destino, setDestino] = useState('');
  const [fecha, setFecha] = useState('');
  const [tipoVehiculo, setTipoVehiculo] = useState('Todos');
  const [horarioSalida, setHorarioSalida] = useState([]);
  const [page, setPage] = useState(1);

  const filteredRoutes = todasLasRutas.filter(r => {
    if (destino && !r.destino.toLowerCase().includes(destino.toLowerCase())) return false;
    return true;
  });

  const toggleHorario = (h) => {
    setHorarioSalida(prev => prev.includes(h) ? prev.filter(x => x !== h) : [...prev, h]);
  };

  return (
    <div>
      {/* Hero search */}
      <section
        className="relative py-14 px-4 text-white"
        style={{
          backgroundImage: `url('/recursos/hero-bg.png')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-black/55" />
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <h1 className="text-3xl md:text-4xl font-black mb-3 drop-shadow">Explora el Chocó a un clic</h1>
          <p className="text-blue-100 mb-8">Tu conexión directa con Quibdó, Istmina y todo el departamento.</p>
          <form
            onSubmit={(e) => { e.preventDefault(); navigate(`/horarios?origen=${origen}&destino=${destino}`); }}
            className="bg-white rounded-2xl p-4 md:p-5 flex flex-col md:flex-row gap-3 items-end"
          >
            <div className="flex-1">
              <label className="block text-xs font-semibold text-gray-500 uppercase mb-1 text-left">Origen</label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input type="text" value={origen} onChange={e => setOrigen(e.target.value)}
                  className="w-full pl-9 pr-3 py-2.5 text-sm text-gray-800 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
              </div>
            </div>
            <div className="flex-1">
              <label className="block text-xs font-semibold text-gray-500 uppercase mb-1 text-left">Destino</label>
              <div className="relative">
                <Navigation className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input type="text" value={destino} onChange={e => setDestino(e.target.value)} placeholder="Istmina"
                  className="w-full pl-9 pr-3 py-2.5 text-sm text-gray-800 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
              </div>
            </div>
            <div className="flex-1">
              <label className="block text-xs font-semibold text-gray-500 uppercase mb-1 text-left">Fecha</label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input type="date" value={fecha} onChange={e => setFecha(e.target.value)}
                  className="w-full pl-9 pr-3 py-2.5 text-sm text-gray-800 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
              </div>
            </div>
            <button type="submit" id="pasajes-search-btn"
              className="bg-blue-700 hover:bg-blue-800 text-white font-semibold px-7 py-3 rounded-xl flex items-center gap-2 transition-all whitespace-nowrap">
              <Search className="w-4 h-4" /> Buscar Viajes
            </button>
          </form>
        </div>
      </section>

      {/* Main content */}
      <div className="max-w-7xl mx-auto px-4 py-10 flex flex-col md:flex-row gap-8">
        {/* Sidebar Filtros */}
        <aside className="w-full md:w-56 flex-shrink-0">
          <div className="bg-white rounded-2xl border border-gray-100 p-5 sticky top-20">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-gray-900 text-sm flex items-center gap-1">
                <Filter className="w-4 h-4" /> Filtros
              </h3>
              <button className="text-xs text-blue-700 hover:underline">Limpiar todo</button>
            </div>

            <div className="mb-5">
              <p className="text-xs font-semibold text-gray-600 uppercase tracking-wide mb-2">Horario de Salida</p>
              {[
                { label: 'Mañana (05:00 - 12:00)', val: 'manana' },
                { label: 'Tarde (12:00 - 18:00)', val: 'tarde' },
                { label: 'Noche (18:00 - 00:00)', val: 'noche' },
              ].map(h => (
                <label key={h.val} className="flex items-center gap-2 text-sm text-gray-600 mb-2 cursor-pointer">
                  <input type="checkbox" checked={horarioSalida.includes(h.val)}
                    onChange={() => toggleHorario(h.val)}
                    className="rounded text-blue-700 focus:ring-blue-500" />
                  {h.label}
                </label>
              ))}
            </div>

            <div className="mb-5">
              <p className="text-xs font-semibold text-gray-600 uppercase tracking-wide mb-2">Tipo de Vehículo</p>
              <div className="flex flex-wrap gap-2">
                {['Todos', 'Microbús', 'Buseta'].map(v => (
                  <button
                    key={v}
                    onClick={() => setTipoVehiculo(v)}
                    className={`text-xs px-3 py-1.5 rounded-full border transition-colors ${
                      tipoVehiculo === v
                        ? 'bg-blue-700 text-white border-blue-700'
                        : 'border-gray-200 text-gray-600 hover:border-blue-300'
                    }`}
                  >
                    {v}
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-blue-50 rounded-xl p-4 text-center">
              <p className="text-xs text-blue-800 font-semibold mb-2">¿Buscas transporte privado para grupos?</p>
              <button className="bg-blue-700 text-white text-xs font-semibold px-4 py-2 rounded-lg hover:bg-blue-800 transition-colors w-full">
                Cotizar ahora
              </button>
            </div>
          </div>
        </aside>

        {/* Routes grid */}
        <div className="flex-1">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredRoutes.map((ruta) => (
              <div key={ruta.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden hover:shadow-md transition-shadow">
                <div className="relative">
                  <img src={ruta.img} alt={`${ruta.origen} a ${ruta.destino}`} className="w-full h-40 object-cover" />
                  <span className="absolute top-2 left-2 bg-black/60 text-white text-xs px-2 py-0.5 rounded-full flex items-center gap-1">
                    <Clock className="w-3 h-3" />{ruta.duracion}
                  </span>
                </div>
                <div className="p-4">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-bold text-gray-900 text-sm">{ruta.origen} → {ruta.destino}</h3>
                      <p className="text-xs text-gray-500 flex items-center gap-1 mt-0.5">
                        <Bus className="w-3 h-3" />{ruta.tipo}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-gray-400">Desde</p>
                      <p className="text-base font-bold text-blue-700">{ruta.precio}</p>
                    </div>
                  </div>
                  <Link
                    to={`/horarios?origen=${ruta.origen}&destino=${ruta.destino}`}
                    id={`pasajes-ruta-${ruta.id}`}
                    className="mt-2 w-full border-2 border-blue-700 text-blue-700 hover:bg-blue-700 hover:text-white font-semibold py-2 rounded-xl text-sm transition-all flex items-center justify-center"
                  >
                    Ver Horarios
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          <div className="flex justify-center items-center gap-2 mt-10">
            <button className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-blue-700 text-sm">«</button>
            <button className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-blue-700 text-sm">‹</button>
            {[1,2,3].map(p => (
              <button
                key={p}
                onClick={() => setPage(p)}
                className={`w-8 h-8 rounded-full text-sm font-medium transition-colors ${
                  page === p ? 'bg-blue-700 text-white' : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                {p}
              </button>
            ))}
            <span className="text-gray-400 text-sm">...</span>
            <button className="w-8 h-8 rounded-full text-sm text-gray-600 hover:bg-gray-100">10</button>
            <button className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-blue-700 text-sm">›</button>
            <button className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-blue-700 text-sm">»</button>
          </div>
        </div>
      </div>

      <CTASection />
    </div>
  );
}
