import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, ChevronDown, ChevronUp, Send } from 'lucide-react';
import CTASection from '../components/CTASection';

const faqs = [
  {
    q: '¿Cómo cancelo un tiquete?',
    a: 'Puedes cancelar tu tiquete hasta 24 horas antes del viaje a través de nuestra plataforma en la sección "Mis Viajes" o acercándote a cualquier taquilla física. Aplican términos y condiciones de reembolso.',
  },
  {
    q: '¿Qué pasa si mi conexión falla?',
    a: 'Nuestra aplicación cuenta con modo offline que te permite acceder a tus tiquetes descargados sin necesidad de conexión a internet. Asegúrate de descargar tu tiquete antes de viajar.',
  },
  {
    q: '¿Es seguro viajar de noche por las rutas del Chocó?',
    a: 'Trabajamos únicamente con empresas legalmente constituidas que cuentan con protocolos de seguridad rigurosos. Sin embargo, te recomendamos verificar las condiciones de cada ruta al momento de la compra.',
  },
];

export default function ContactoPage() {
  const [openFaq, setOpenFaq] = useState(0);
  const [form, setForm] = useState({ nombre: '', correo: '', asunto: '', mensaje: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('¡Mensaje enviado! Te contactaremos pronto.');
    setForm({ nombre: '', correo: '', asunto: '', mensaje: '' });
  };

  return (
    <div>
      {/* Hero */}
      <section
        className="relative h-64 md:h-80 flex items-center justify-center text-white text-center px-4"
        style={{
          backgroundImage: `url('/recursos/hero-bg.png')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-blue-900/70" />
        <div className="relative z-10">
          <h1 className="text-3xl md:text-4xl font-black mb-3">
            Ponte en contacto con nosotros
          </h1>
          <p className="text-blue-100 max-w-xl mx-auto text-sm md:text-base mb-6">
            Estamos aquí para ayudarte a recorrer el Chocó sin contratiempos. Tu viaje y seguridad
            son nuestra prioridad número uno.
          </p>
          <a
            href="#faqs"
            id="contact-ver-faqs"
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2.5 rounded-xl text-sm transition-all inline-block"
          >
            Ver Preguntas Frecuentes
          </a>
        </div>
      </section>

      {/* Form + Info */}
      <section className="py-14 px-4 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Form */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-7">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Envíanos un mensaje</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Nombre Completo</label>
                  <input
                    id="contact-nombre"
                    type="text"
                    placeholder="Ej. Juan Pérez"
                    value={form.nombre}
                    onChange={e => setForm(p => ({ ...p, nombre: e.target.value }))}
                    className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Correo Electrónico</label>
                  <input
                    id="contact-correo"
                    type="email"
                    placeholder="correo@ejemplo.com"
                    value={form.correo}
                    onChange={e => setForm(p => ({ ...p, correo: e.target.value }))}
                    className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Asunto</label>
                <input
                  id="contact-asunto"
                  type="text"
                  placeholder="¿En qué podemos ayudarte?"
                  value={form.asunto}
                  onChange={e => setForm(p => ({ ...p, asunto: e.target.value }))}
                  className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Mensaje</label>
                <textarea
                  id="contact-mensaje"
                  rows={5}
                  placeholder="Escribe tu mensaje aquí..."
                  value={form.mensaje}
                  onChange={e => setForm(p => ({ ...p, mensaje: e.target.value }))}
                  className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                />
              </div>
              <button
                type="submit"
                id="contact-enviar"
                className="w-full bg-blue-700 hover:bg-blue-800 text-white font-semibold py-3 rounded-xl flex items-center justify-center gap-2 transition-all"
              >
                <Send className="w-4 h-4" />
                Enviar Mensaje
              </button>
            </form>
          </div>

          {/* Contact Info */}
          <div>
            <h2 className="text-xl font-bold text-gray-900 mb-6">Información de Contacto</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                {
                  icon: MapPin,
                  title: 'Sede Principal',
                  lines: ['Carrera 1 # 24-45, Terminal', 'de Transportes, Quibdó, Chocó.'],
                },
                {
                  icon: Phone,
                  title: 'Línea de Atención',
                  lines: ['+57 (604) 671-0000', '01 8000 910 200'],
                },
                {
                  icon: Mail,
                  title: 'Correo Electrónico',
                  lines: ['soporte@chocoenruta.com', 'info@chocoenruta.com'],
                },
                {
                  icon: Clock,
                  title: 'Horarios',
                  lines: ['Lunes a Viernes: 6am – 8pm', 'Sábados y Domingos: 7am – 6pm'],
                },
              ].map((item) => (
                <div key={item.title} className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
                  <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center mb-3">
                    <item.icon className="w-5 h-5 text-blue-700" />
                  </div>
                  <h3 className="font-bold text-gray-900 text-sm mb-1">{item.title}</h3>
                  {item.lines.map((l, i) => (
                    <p key={i} className="text-xs text-gray-500">{l}</p>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mapa */}
      <section className="h-72 md:h-96 bg-gray-200 overflow-hidden mx-4 md:mx-8 lg:mx-16 rounded-2xl mb-14">
        <iframe
          title="Ubicación Terminal Quibdó"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3975.7869289580165!2d-76.65535!3d5.69418!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e4ecae3ccc9e0c5%3A0x5d6f8a2b9b4e4d31!2sTerminal%20de%20Transporte%20de%20Quibd%C3%B3!5e0!3m2!1ses!2sco!4v1700000000000!5m2!1ses!2sco"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </section>

      {/* FAQs */}
      <section id="faqs" className="py-14 px-4 max-w-4xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 text-center mb-10">
          Preguntas Frecuentes
        </h2>
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div key={i} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
              <button
                id={`faq-${i}`}
                onClick={() => setOpenFaq(openFaq === i ? -1 : i)}
                className="w-full flex items-center justify-between px-6 py-4 text-left"
              >
                <span className="font-semibold text-gray-900 text-sm">{faq.q}</span>
                {openFaq === i ? (
                  <ChevronUp className="w-5 h-5 text-gray-400 flex-shrink-0" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-gray-400 flex-shrink-0" />
                )}
              </button>
              {openFaq === i && (
                <div className="px-6 pb-5">
                  <p className="text-sm text-gray-600 leading-relaxed">{faq.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      <CTASection />
    </div>
  );
}
