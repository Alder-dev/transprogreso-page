import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { User, CreditCard, Phone, Mail, ArrowRight, CheckCircle, ShieldCheck, Calendar } from 'lucide-react';
import CTASection from '../components/CTASection';

export default function DatosPasajeroPage() {
  const [form, setForm] = useState({ nombre: '', cedula: '', telefono: '', email: '' });
  const [nombreOk, setNombreOk] = useState(false);

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
          {/* Form */}
          <div className="md:col-span-3 bg-white rounded-2xl border border-gray-100 shadow-sm p-7">
            <h1 className="text-xl font-bold text-gray-900 mb-1">Información del Pasajero</h1>
            <p className="text-sm text-gray-500 mb-6">
              Por favor, ingresa los datos tal como aparecen en tu documento oficial.
            </p>

            <div className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Nombre Completo</label>
                <div className="relative">
                  <input
                    id="pasajero-nombre"
                    type="text"
                    placeholder="Ej: Juan Alberto Pérez Rodríguez"
                    value={form.nombre}
                    onChange={e => {
                      setForm(p => ({ ...p, nombre: e.target.value }));
                      setNombreOk(e.target.value.length > 3);
                    }}
                    className="w-full pr-10 px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  {nombreOk && (
                    <CheckCircle className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-green-500" />
                  )}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Número de Documento (Cédula)</label>
                  <div className="relative">
                    <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      id="pasajero-cedula"
                      type="text"
                      placeholder="1234567890"
                      value={form.cedula}
                      onChange={e => setForm(p => ({ ...p, cedula: e.target.value }))}
                      className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Teléfono de contacto</label>
                  <div className="flex gap-2">
                    <div className="flex-shrink-0">
                      <input
                        type="text"
                        value="+57"
                        readOnly
                        className="w-14 py-3 border border-gray-200 rounded-xl text-sm text-center bg-gray-50 text-gray-600"
                      />
                    </div>
                    <div className="relative flex-1">
                      <input
                        id="pasajero-telefono"
                        type="tel"
                        placeholder="300 123 4567"
                        value={form.telefono}
                        onChange={e => setForm(p => ({ ...p, telefono: e.target.value }))}
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Correo electrónico <span className="text-gray-400 font-normal text-xs ml-1">Opcional</span>
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    id="pasajero-email"
                    type="email"
                    placeholder="ejemplo@correo.com"
                    value={form.email}
                    onChange={e => setForm(p => ({ ...p, email: e.target.value }))}
                    className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div>
                <Link
                  to="/metodo-pago"
                  id="ir-a-pago"
                  className="w-full bg-blue-700 hover:bg-blue-800 text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 transition-all"
                >
                  Ir a Pago <ArrowRight className="w-4 h-4" />
                </Link>
                <p className="text-xs text-gray-400 text-center mt-2">
                  Al continuar, aceptas nuestras políticas de privacidad y términos de servicio.
                </p>
              </div>
            </div>
          </div>

          {/* Summary */}
          <div className="md:col-span-2">
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Resumen de tu Viaje</h3>

              <div className="rounded-xl overflow-hidden mb-4">
                <img
                  src="/recursos/hero-bg.png"
                  alt="Quibdó - Istmina"
                  className="w-full h-36 object-cover"
                />
                <div className="bg-gray-900 text-white p-3">
                  <p className="text-xs text-gray-300">Destino</p>
                  <p className="font-bold">Quibdó, Istmina</p>
                </div>
              </div>

              <div className="space-y-3">
                {[
                  { icon: User, label: 'Asiento seleccionado', val: '12A - Ventana', action: 'Cambiar' },
                  { icon: Calendar, label: 'Fecha de salida', val: '24 Oct, 2023' },
                  { icon: ShieldCheck, label: 'Clase', val: 'Turista Premium' },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-9 h-9 bg-blue-50 rounded-xl flex items-center justify-center flex-shrink-0">
                      <item.icon className="w-4 h-4 text-blue-700" />
                    </div>
                    <div className="flex-1">
                      <p className="text-xs text-gray-400">{item.label}</p>
                      <p className="font-semibold text-sm text-gray-900">{item.val}</p>
                    </div>
                    {item.action && (
                      <button className="text-xs text-blue-700 hover:underline font-medium">{item.action}</button>
                    )}
                  </div>
                ))}
              </div>

              <div className="border-t border-gray-100 mt-5 pt-4 space-y-2">
                <div className="flex justify-between text-sm text-gray-500">
                  <span>Tarifa base</span>
                  <span>$25.000</span>
                </div>
                <div className="flex justify-between text-sm text-gray-500">
                  <span>Tasas e impuestos</span>
                  <span>$4.000</span>
                </div>
                <div className="flex justify-between font-black text-gray-900 text-base pt-2 border-t border-gray-100">
                  <span>Total</span>
                  <span className="text-blue-700">$29.000</span>
                </div>
              </div>

              <p className="text-xs text-gray-400 flex items-center gap-1 mt-3 justify-center">
                <ShieldCheck className="w-3.5 h-3.5 text-gray-400" />
                Pago 100% seguro y encriptado
              </p>
            </div>
          </div>
        </div>
      </div>

      <CTASection />
    </div>
  );
}
