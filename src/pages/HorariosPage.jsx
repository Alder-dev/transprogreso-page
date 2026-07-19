import React, { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ChevronDown, ArrowRight, Bus, ChevronLeft } from 'lucide-react';
import CTASection from '../components/CTASection';

const viajes = [
  {
    id: 1,
    hora_salida: '08:00 AM',
    hora_llegada: '10:30 AM',
    duracion: '2H 30M',
    tipo: 'Microbús Aire Acond.',
    asientos_libres: 18,
    precio: '$25.000',
    recomendado: true,
    parada: 'Directo',
  },
  {
    id: 2,
    hora_salida: '09:15 AM',
    hora_llegada: '11:45 AM',
    duracion: '2H 30M',
    tipo: 'Buseta Tradicional',
    asientos_libres: 12,
    precio: '$22.000',
    recomendado: false,
    parada: 'Directo',
  },
  {
    id: 3,
    hora_salida: '11:00 AM',
    hora_llegada: '01:15 PM',
    duracion: '2H 15M',
    tipo: 'Microbús Ejecutivo',
    asientos_libres: 6,
    precio: '$30.000',
    recomendado: false,
    parada: 'Expreso',
  },
];

export default function HorariosPage() {
  const [searchParams] = useSearchParams();
  const origen = searchParams.get('origen') || 'Quibdó';
  const destino = searchParams.get('destino') || 'Istmina';
  const [ordenar, setOrdenar] = useState('Más baratos');
  const [tipoVehiculo, setTipoVehiculo] = useState('Todos');
  const [horarioSalida, setHorarioSalida] = useState([]);

  const toggleHorario = (h) => {
    setHorarioSalida(prev => prev.includes(h) ? prev.filter(x => x !== h) : [...prev, h]);
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <nav className="text-xs text-gray-500 mb-4 flex items-center gap-1">
          <Link to="/" className="hover:text-blue-700">Inicio</Link>
          <span>/</span>
          <span className="text-gray-700 font-medium">Horarios Disponibles</span>
        </nav>

        {/* Header */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6 mb-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-black text-gray-900 flex items-center gap-2">
              {origen} <ArrowRight className="w-6 h-6 text-gray-400" /> {destino}
            </h1>
            <p className="text-sm text-gray-500 flex items-center gap-1 mt-1">
              📅 Viernes, 25 de Octubre, 2023
            </p>
          </div>
          <button className="bg-blue-700 hover:bg-blue-800 text-white font-semibold px-5 py-2.5 rounded-xl flex items-center gap-2 text-sm transition-all">
            Modificar Búsqueda <ChevronDown className="w-4 h-4" />
          </button>
        </div>

        <div className="flex flex-col md:flex-row gap-6">
          {/* Sidebar */}
          <aside className="w-full md:w-56 flex-shrink-0">
            <div className="bg-white rounded-2xl border border-gray-100 p-5 sticky top-20">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-bold text-gray-900 text-sm">Filtros</h3>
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

          {/* Resultados */}
          <div className="flex-1">
            <div className="flex items-center justify-between mb-4">
              <p className="text-sm text-gray-700 font-medium">
                <span className="font-bold">12 viajes</span> encontrados para hoy
              </p>
              <div className="flex items-center gap-2 text-sm text-gray-500">
                Ordenar por:
                <button className="text-blue-700 font-semibold flex items-center gap-1">
                  {ordenar} <ChevronDown className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="space-y-4">
              {viajes.map((v) => (
                <div
                  key={v.id}
                  className={`bg-white rounded-2xl border shadow-sm p-5 md:p-6 ${
                    v.recomendado ? 'border-blue-200 ring-1 ring-blue-100' : 'border-gray-100'
                  }`}
                >
                  {v.recomendado && (
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-xs bg-green-100 text-green-700 font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wide">
                        Recomendado
                      </span>
                      <span className="text-xs text-gray-500 flex items-center gap-1">
                        <Bus className="w-3 h-3" /> {v.tipo}
                      </span>
                    </div>
                  )}
                  {!v.recomendado && (
                    <p className="text-xs text-gray-500 flex items-center gap-1 mb-3">
                      <Bus className="w-3 h-3" /> {v.tipo}
                    </p>
                  )}

                  <div className="flex flex-col md:flex-row md:items-center gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-4 mb-2">
                        <div>
                          <p className="text-2xl font-black text-gray-900">{v.hora_salida}</p>
                          <p className="text-xs text-gray-500">{origen}</p>
                        </div>
                        <div className="flex-1 flex flex-col items-center">
                          <p className="text-xs text-gray-400 font-medium">{v.duracion}</p>
                          <div className="w-full flex items-center gap-1 my-1">
                            <div className="flex-1 h-px bg-gray-200" />
                            <Bus className="w-4 h-4 text-gray-400" />
                            <div className="flex-1 h-px bg-gray-200" />
                          </div>
                          <p className="text-xs text-gray-400">{v.parada}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-2xl font-black text-gray-900">{v.hora_llegada}</p>
                          <p className="text-xs text-gray-500">{destino}</p>
                        </div>
                      </div>
                      <p className="text-xs text-gray-400">{v.asientos_libres} asientos libre{v.asientos_libres !== 1 ? 's' : ''}</p>
                    </div>

                    <div className="md:text-right flex flex-col md:items-end gap-2">
                      <p className="text-xs text-gray-400">Precio por persona</p>
                      <p className="text-2xl font-black text-blue-700">{v.precio} <span className="text-sm font-semibold text-gray-500">COP</span></p>
                      <Link
                        to="/seleccion-asientos"
                        id={`elegir-viaje-${v.id}`}
                        className="bg-gray-100 hover:bg-blue-700 hover:text-white text-gray-800 font-semibold px-6 py-2.5 rounded-xl text-sm transition-all flex items-center gap-1"
                      >
                        Elegir <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <CTASection />
    </div>
  );
}
