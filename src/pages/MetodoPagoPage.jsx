import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Bus, Info, CheckCircle } from 'lucide-react';
import CTASection from '../components/CTASection';

const opciones = [
  {
    id: 'terminal',
    icon: Bus,
    title: 'Pago en Terminal',
    desc: 'Reserva tu cupo ahora y realiza el pago directamente en la taquilla o al abordar el vehículo.',
  },
  {
    id: 'anticipado',
    icon: Bus,
    title: 'Pago Anticipado en Línea',
    desc: 'Paga ahora de forma segura con tarjeta débito, crédito o PSE y confirma tu reserva al instante.',
  },
];

export default function MetodoPagoPage() {
  const [selected, setSelected] = useState('terminal');

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="max-w-3xl mx-auto px-4 py-10">
        <h1 className="text-2xl font-bold text-gray-900 mb-1">¿Cómo deseas pagar?</h1>
        <p className="text-sm text-gray-500 mb-8">
          Selecciona la opción que más te convenga para completar tu reserva.
        </p>

        <div className="space-y-4 mb-8">
          {opciones.map((op) => (
            <label
              key={op.id}
              htmlFor={`pago-${op.id}`}
              className={`block bg-white rounded-2xl border-2 p-5 cursor-pointer transition-all ${
                selected === op.id
                  ? 'border-blue-700 shadow-md'
                  : 'border-gray-100 hover:border-gray-200 shadow-sm'
              }`}
            >
              <div className="flex items-start gap-4">
                <input
                  type="radio"
                  id={`pago-${op.id}`}
                  name="metodo-pago"
                  value={op.id}
                  checked={selected === op.id}
                  onChange={() => setSelected(op.id)}
                  className="mt-1 text-blue-700 focus:ring-blue-500"
                />
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-1">
                    <div className="w-9 h-9 bg-blue-50 rounded-xl flex items-center justify-center">
                      <op.icon className="w-5 h-5 text-blue-700" />
                    </div>
                    <h3 className="font-bold text-gray-900">{op.title}</h3>
                    {selected === op.id && (
                      <CheckCircle className="w-5 h-5 text-blue-700 ml-auto" />
                    )}
                  </div>
                  <p className="text-sm text-gray-500 ml-12">{op.desc}</p>
                </div>
              </div>
            </label>
          ))}
        </div>

        {/* Important notice */}
        <div className="bg-blue-50 border border-blue-100 rounded-2xl p-4 flex items-start gap-3 mb-10">
          <Info className="w-5 h-5 text-blue-700 flex-shrink-0 mt-0.5" />
          <p className="text-sm text-blue-800">
            <strong>Importante:</strong> Tu reserva se mantendrá activa hasta 15 minutos antes del
            viaje. Si no llegas a tiempo, el cupo podrá ser liberado.
          </p>
        </div>

        <Link
          to="/confirmacion"
          id="confirmar-reserva"
          className="block w-full bg-blue-700 hover:bg-blue-800 text-white font-bold py-4 rounded-2xl text-center transition-all text-base"
        >
          Confirmar Reserva
        </Link>
        <p className="text-xs text-gray-400 text-center mt-2">
          Al confirmar, aceptas nuestros términos y condiciones de servicio.
        </p>
      </div>

      <CTASection />
    </div>
  );
}
