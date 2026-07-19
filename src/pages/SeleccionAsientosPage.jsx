import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, ArrowRight } from 'lucide-react';
import CTASection from '../components/CTASection';

const ROWS = [
  [1, 2, null, 11, 12],
  [3, 4, null, 13, 14],
  [5, 6, null, 15, 16],
  [7, 8, null, 17, 18],
  ['x', 'x', null, 19, 20],
];

const ocupados = [3, 7, 12, 16];

export default function SeleccionAsientosPage() {
  const [selected, setSelected] = useState([]);

  const toggleSeat = (num) => {
    if (num === null || num === 'x' || ocupados.includes(num)) return;
    setSelected(prev =>
      prev.includes(num) ? prev.filter(s => s !== num) : [...prev, num]
    );
  };

  const getSeatStyle = (num) => {
    if (num === null || num === 'x') return 'invisible';
    if (ocupados.includes(num)) return 'bg-gray-300 text-gray-500 cursor-not-allowed';
    if (selected.includes(num)) return 'bg-blue-700 text-white cursor-pointer shadow-md';
    return 'bg-white border-2 border-gray-200 text-gray-700 cursor-pointer hover:border-blue-400 hover:bg-blue-50';
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <nav className="text-xs text-gray-500 mb-6 flex items-center gap-1">
          <Link to="/pasajes" className="hover:text-blue-700 text-blue-700">Búsqueda</Link>
          <span>/</span>
          <span className="text-gray-700 font-medium">Selección de Asientos</span>
        </nav>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
          {/* Seat map */}
          <div className="md:col-span-3 bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Mapa del Bus</h2>
            
            {/* Legend */}
            <div className="flex items-center gap-5 mb-6">
              {[
                { label: 'Libre', cls: 'bg-white border-2 border-gray-300' },
                { label: 'Ocupado', cls: 'bg-gray-300' },
                { label: 'Tu Selección', cls: 'bg-blue-700' },
              ].map(l => (
                <div key={l.label} className="flex items-center gap-1.5">
                  <div className={`w-4 h-4 rounded ${l.cls}`} />
                  <span className="text-xs text-gray-500">{l.label}</span>
                </div>
              ))}
            </div>

            {/* Bus outline */}
            <div className="border-2 border-gray-200 rounded-2xl p-6 bg-gray-50">
              {/* Driver icon */}
              <div className="flex justify-end mb-4 pr-2">
                <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center text-gray-500 text-lg">
                  🚌
                </div>
              </div>

              <div className="space-y-2">
                {ROWS.map((row, ri) => (
                  <div key={ri} className="grid grid-cols-5 gap-2">
                    {row.map((seat, si) => (
                      <div key={si} className={si === 2 ? 'flex-1' : ''}>
                        {seat === null ? (
                          <div className="h-10" />
                        ) : (
                          <button
                            id={seat !== 'x' ? `asiento-${seat}` : undefined}
                            onClick={() => toggleSeat(seat)}
                            className={`w-full h-10 rounded-lg text-sm font-semibold transition-all ${getSeatStyle(seat)}`}
                          >
                            {seat !== 'x' ? seat : ''}
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Summary */}
          <div className="md:col-span-2 space-y-4">
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-5">Resumen del Viaje</h3>
              
              <div className="space-y-4 mb-5">
                <div className="flex items-start gap-3">
                  <div className="mt-1 w-3 h-3 rounded-full border-2 border-blue-700 flex-shrink-0" />
                  <div>
                    <p className="text-xs text-gray-400 uppercase tracking-wide">Origen</p>
                    <p className="font-bold text-gray-900">Quibdó</p>
                    <p className="text-xs text-gray-500">Hoy, 22:30</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="mt-1 w-3 h-3 rounded-full bg-blue-700 flex-shrink-0" />
                  <div>
                    <p className="text-xs text-gray-400 uppercase tracking-wide">Destino</p>
                    <p className="font-bold text-gray-900">Istmina</p>
                    <p className="text-xs text-gray-500">Mañana, 06:15</p>
                  </div>
                </div>
              </div>

              <div className="border-t border-gray-100 pt-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Asiento seleccionado</span>
                  <span className="font-bold text-blue-700">
                    {selected.length > 0 ? `N° ${selected.join(' y N° ')}` : '—'}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Tipo de Servicio</span>
                  <span className="font-bold text-gray-900">Premium Plus</span>
                </div>
              </div>

              <div className="border-t border-gray-100 pt-4 mt-4 flex justify-between items-center">
                <span className="font-bold text-gray-900">Total a pagar</span>
                <span className="text-2xl font-black text-blue-700">$25,000</span>
              </div>

              <Link
                to="/datos-pasajero"
                id="continuar-datos"
                className="mt-5 w-full bg-blue-700 hover:bg-blue-800 text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 transition-all text-sm"
              >
                Continuar a Datos <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 flex items-start gap-3">
              <ShieldCheck className="w-10 h-10 text-blue-700 flex-shrink-0" />
              <div>
                <p className="font-semibold text-sm text-gray-900">Pago Seguro</p>
                <p className="text-xs text-gray-500">Tus datos están protegidos por cifrado SSL de 256 bits.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <CTASection />
    </div>
  );
}
