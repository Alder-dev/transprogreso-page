import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Download, X, Calendar, Clock, Plane, Ship, ChevronRight } from 'lucide-react';
import CTASection from '../components/CTASection';

const viajesProximos = [
  {
    id: 1,
    origen: 'Quibdó',
    destino: 'Nuquí',
    fecha: '24 de Oct, 2023',
    hora: '08:00 AM',
    tipo: 'Vuelo Regional - AeroChocó',
    icono: Plane,
    codigo: 'CR-8829',
    estado: 'CONFIRMADO',
    estadoColor: 'bg-green-100 text-green-700',
    img: 'https://images.unsplash.com/photo-1439405326854-014607f694d7?w=300&h=180&fit=crop&q=80',
    ticketDisponible: true,
  },
  {
    id: 2,
    origen: 'Bahía Solano',
    destino: 'Quibdó',
    fecha: '02 de Nov, 2023',
    hora: '11:30 AM',
    tipo: 'Lancha Rápida - Pacífico Express',
    icono: Ship,
    codigo: 'CR-9104',
    estado: 'PENDIENTE',
    estadoColor: 'bg-yellow-100 text-yellow-700',
    img: 'https://images.unsplash.com/photo-1501179691627-eeaa65ea017c?w=300&h=180&fit=crop&q=80',
    ticketDisponible: false,
  },
];

export default function MisViajesPage() {
  const [tab, setTab] = useState('proximos');

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="max-w-5xl mx-auto px-4 py-10">
        <div className="mb-8">
          <h1 className="text-3xl font-black text-gray-900">Mis Viajes</h1>
          <p className="text-gray-500 text-sm mt-1">
            Gestiona tus reservas próximas y pasadas por la región del Chocó.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 border-b border-gray-200 mb-8">
          {['proximos', 'pasados'].map((t) => (
            <button
              key={t}
              id={`tab-${t}`}
              onClick={() => setTab(t)}
              className={`px-6 py-3 text-sm font-semibold capitalize transition-colors ${
                tab === t
                  ? 'text-blue-700 border-b-2 border-blue-700'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              {t === 'proximos' ? 'Próximos' : 'Pasados'}
            </button>
          ))}
        </div>

        {/* Viajes */}
        {tab === 'proximos' ? (
          <div className="space-y-5">
            {viajesProximos.map((viaje) => (
              <div key={viaje.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="flex flex-col md:flex-row">
                  <div className="relative md:w-44 h-36 md:h-auto flex-shrink-0">
                    <img src={viaje.img} alt={viaje.destino} className="w-full h-full object-cover" />
                    <span className={`absolute top-2 left-2 text-xs font-bold px-2.5 py-1 rounded-full ${viaje.estadoColor}`}>
                      {viaje.estado}
                    </span>
                  </div>
                  <div className="flex-1 p-5 flex flex-col md:flex-row gap-4 justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="text-lg font-bold text-gray-900">
                          {viaje.origen} → {viaje.destino}
                        </h3>
                      </div>
                      <div className="text-xs text-gray-500 flex items-center gap-3 mb-2">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" /> {viaje.fecha}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" /> {viaje.hora}
                        </span>
                      </div>
                      <p className="text-xs text-gray-500 flex items-center gap-1 mb-3">
                        <viaje.icono className="w-3 h-3" />
                        {viaje.tipo}
                      </p>
                      <div className="flex gap-3 flex-wrap">
                        {viaje.ticketDisponible ? (
                          <button id={`descargar-ticket-${viaje.id}`}
                            className="flex items-center gap-1.5 bg-blue-700 text-white text-xs font-semibold px-4 py-2 rounded-lg hover:bg-blue-800 transition-colors">
                            <Download className="w-3.5 h-3.5" /> Descargar Ticket
                          </button>
                        ) : (
                          <button disabled
                            className="flex items-center gap-1.5 border border-gray-200 text-gray-400 text-xs font-semibold px-4 py-2 rounded-lg cursor-not-allowed">
                            <Download className="w-3.5 h-3.5" /> Ticket no disponible
                          </button>
                        )}
                        <button id={`cancelar-viaje-${viaje.id}`}
                          className="flex items-center gap-1.5 border border-gray-200 text-gray-600 text-xs font-semibold px-4 py-2 rounded-lg hover:border-red-300 hover:text-red-600 transition-colors">
                          <X className="w-3.5 h-3.5" /> Cancelar Viaje
                        </button>
                      </div>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <p className="text-xs text-gray-400 mb-1">CÓDIGO</p>
                      <p className="text-sm font-bold text-blue-700">{viaje.codigo}</p>
                      <button className="mt-3 text-xs text-blue-700 hover:underline flex items-center gap-0.5 ml-auto">
                        Ver detalles <ChevronRight className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {/* Pasados section hint */}
            <div className="bg-white rounded-2xl border border-dashed border-gray-200 p-10 text-center">
              <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Clock className="w-6 h-6 text-gray-400" />
              </div>
              <h3 className="text-gray-700 font-semibold mb-1">¿Buscas tus viajes antiguos?</h3>
              <p className="text-sm text-gray-400 mb-4">
                Todos tus recorridos completados se encuentran en la pestaña de 'Pasados'.
              </p>
              <button
                onClick={() => setTab('pasados')}
                className="text-sm text-blue-700 border border-blue-200 px-5 py-2 rounded-xl hover:bg-blue-50 transition-colors font-medium"
              >
                Explorar historial
              </button>
            </div>
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Clock className="w-8 h-8 text-gray-300" />
            </div>
            <h3 className="text-gray-500 font-medium">No tienes viajes pasados aún</h3>
            <p className="text-sm text-gray-400 mt-1 mb-6">Tus viajes completados aparecerán aquí</p>
            <Link to="/pasajes" className="text-sm bg-blue-700 text-white px-6 py-3 rounded-xl hover:bg-blue-800 transition-colors font-semibold">
              Buscar nuevos viajes
            </Link>
          </div>
        )}
      </div>

      <CTASection />
    </div>
  );
}
