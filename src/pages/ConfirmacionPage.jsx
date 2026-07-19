import React from 'react';
import { Link } from 'react-router-dom';
import { Download, Printer, Calendar, Share2, Info, ArrowRight } from 'lucide-react';
import CTASection from '../components/CTASection';

export default function ConfirmacionPage() {
  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Top bar */}
      <div className="bg-white border-b border-gray-100 px-4 py-3 flex items-center justify-between max-w-7xl mx-auto">
        <div className="flex items-center gap-2 text-blue-700 font-semibold text-sm">
          🎫 Mi Tiquete
        </div>
        <button className="text-gray-500 hover:text-gray-700">
          <Share2 className="w-5 h-5" />
        </button>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-10">
        <h1 className="text-2xl font-black text-gray-900 text-center mb-1">¡Buen Viaje!</h1>
        <p className="text-gray-500 text-sm text-center mb-8">Tu reserva ha sido confirmada con éxito.</p>

        {/* Ticket */}
        <div className="bg-white rounded-3xl shadow-lg overflow-hidden mb-6">
          {/* QR area */}
          <div className="p-8 flex flex-col items-center">
            <div
              className="w-36 h-36 rounded-2xl mb-5 flex items-center justify-center"
              style={{ background: 'linear-gradient(135deg, #f4a261, #e76f51)' }}
            >
              <div className="w-20 h-20 bg-white rounded-xl flex items-center justify-center">
                <svg viewBox="0 0 100 100" className="w-16 h-16">
                  {/* Simple QR pattern */}
                  {[0,1,2,3,4,5,6].map(r => [0,1,2,3,4,5,6].map(c => {
                    const val = ((r * 7 + c) * 3 + r) % 2;
                    return val ? (
                      <rect key={`${r}-${c}`} x={c*14+1} y={r*14+1} width="12" height="12" fill="#1e3a8a" rx="1" />
                    ) : null;
                  }))}
                </svg>
              </div>
            </div>

            <p className="text-xs text-gray-400 uppercase tracking-widest mb-1">Número de reserva</p>
            <p className="text-2xl font-black text-blue-700 mb-2">ABC-12345</p>

            {/* Ticket divider */}
            <div className="w-full flex items-center gap-2 my-4">
              <div className="flex-1 border-t border-dashed border-gray-200" />
              <div className="w-4 h-4 rounded-full bg-gray-100 border border-gray-200" />
              <div className="flex-1 border-t border-dashed border-gray-200" />
            </div>

            {/* Ticket info */}
            <div className="w-full grid grid-cols-2 gap-y-4 gap-x-6">
              <div>
                <p className="text-xs text-gray-400 uppercase tracking-wide mb-0.5">Origen</p>
                <p className="font-bold text-gray-900">Quibdó</p>
                <p className="text-xs text-gray-400">Chocó</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-gray-400 uppercase tracking-wide mb-0.5">Destino</p>
                <p className="font-bold text-gray-900">Istmina</p>
                <p className="text-xs text-gray-400">Chocó</p>
              </div>
              <div>
                <p className="text-xs text-gray-400 uppercase tracking-wide mb-0.5">Pasajero</p>
                <p className="font-bold text-gray-900">Juan Pérez</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-gray-400 uppercase tracking-wide mb-0.5">Fecha</p>
                <p className="font-bold text-gray-900">24 Mayo, 2024</p>
              </div>
              <div>
                <p className="text-xs text-gray-400 uppercase tracking-wide mb-0.5">Hora</p>
                <p className="font-bold text-gray-900">14:30</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-gray-400 uppercase tracking-wide mb-0.5">Asiento</p>
                <p className="font-bold text-gray-900">12A (Ventana)</p>
              </div>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="space-y-3 mb-6">
          <button
            id="descargar-pdf"
            className="w-full bg-blue-700 hover:bg-blue-800 text-white font-bold py-3.5 rounded-2xl flex items-center justify-center gap-2 transition-all"
          >
            <Download className="w-5 h-5" />
            Descargar PDF
          </button>
          <div className="grid grid-cols-2 gap-3">
            <button
              id="imprimir-ticket"
              className="border border-gray-200 hover:bg-gray-50 text-gray-700 font-semibold py-3 rounded-2xl flex items-center justify-center gap-2 text-sm transition-colors"
            >
              <Printer className="w-4 h-4" /> Imprimir
            </button>
            <button
              id="agregar-calendario"
              className="border border-gray-200 hover:bg-gray-50 text-gray-700 font-semibold py-3 rounded-2xl flex items-center justify-center gap-2 text-sm transition-colors"
            >
              <Calendar className="w-4 h-4" /> Calendario
            </button>
          </div>
        </div>

        {/* Notice */}
        <div className="bg-blue-50 border border-blue-100 rounded-2xl p-4 flex items-start gap-3">
          <Info className="w-5 h-5 text-blue-700 flex-shrink-0 mt-0.5" />
          <p className="text-sm text-blue-800">
            Por favor, llega al terminal al menos 25 minutos antes de tu viaje. Presenta este código
            digital o la versión impresa en el mostrador de embarque.
          </p>
        </div>
      </div>

      <CTASection />
    </div>
  );
}
