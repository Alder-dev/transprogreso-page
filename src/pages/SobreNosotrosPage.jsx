import React from 'react';
import { Link } from 'react-router-dom';
import { Rocket, Eye, WifiOff, ShieldCheck, Users, ArrowRight } from 'lucide-react';
import CTASection from '../components/CTASection';

const features = [
  {
    icon: WifiOff,
    title: 'Modo Offline',
    desc: 'Sabemos que la señal puede fallar. Nuestra App permite consultar tus tiquetes y rutas descargadas sin necesidad de conexión a internet constante.',
  },
  {
    icon: ShieldCheck,
    title: 'Seguridad Garantizada',
    desc: 'Trabajamos únicamente con empresas de transporte legalmente constituidas y con seguros vigentes para que tu viaje siempre sea seguro.',
  },
  {
    icon: Users,
    title: 'Apoyo a la Comunidad',
    desc: 'Reinvertimos parte de nuestras utilidades en proyectos locales de infraestructura y educación en las rutas que operamos.',
  },
];

export default function SobreNosotrosPage() {
  return (
    <div>
      {/* Hero */}
      <section
        className="relative h-80 md:h-96 flex flex-col justify-center px-[15%] text-white"
        style={{
          backgroundImage: `url('/recursos/hero-bg.png')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/30" />
        <div className="relative z-10 max-w-3xl">
          <p className="text-xs font-semibold tracking-widest text-blue-300 uppercase mb-2">
            Sobre nosotros
          </p>
          <h1 className="text-3xl md:text-5xl font-black mb-4 leading-tight">
            Conectando las regiones<br />de nuestro Chocó.
          </h1>
          <p className="text-gray-200 text-sm md:text-base max-w-2xl mb-6">
            Somos más que una plataforma de tiquetes; somos el puente tecnológico que une a las
            comunidades, facilitando el transporte seguro y confiable en uno de los departamentos
            más biodiversos del mundo.
          </p>
          <Link
            to="/pasajes"
            id="about-explorar-rutas"
            className="bg-blue-700 hover:bg-blue-800 text-white font-semibold px-7 py-3 rounded-xl inline-flex items-center gap-2 transition-all"
          >
            Explorar Rutas <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Misión / Visión */}
      <section className="py-16 px-4 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div className="space-y-6">
            {/* Misión */}
            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm relative overflow-hidden">
              <div className="absolute top-3 right-3 text-gray-100">
                <Rocket className="w-12 h-12" />
              </div>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-9 h-9 bg-blue-100 rounded-xl flex items-center justify-center">
                  <Rocket className="w-5 h-5 text-blue-700" />
                </div>
                <h2 className="text-xl font-bold text-gray-900">Misión</h2>
              </div>
              <p className="text-gray-600 text-sm leading-relaxed">
                Transformar la experiencia de viaje en el Chocó mediante soluciones tecnológicas
                innovadoras que eliminen las barreras de acceso, garantizando que cada habitante y
                visitante pueda planear su ruta con total confianza y facilidad.
              </p>
            </div>

            {/* Visión */}
            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm relative overflow-hidden">
              <div className="absolute top-3 right-3 text-gray-100">
                <Eye className="w-12 h-12" />
              </div>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-9 h-9 bg-blue-100 rounded-xl flex items-center justify-center">
                  <Eye className="w-5 h-5 text-blue-700" />
                </div>
                <h2 className="text-xl font-bold text-gray-900">Visión</h2>
              </div>
              <p className="text-gray-600 text-sm leading-relaxed">
                Para el 2030, ser la plataforma líder de movilidad multimodal en el pacífico
                colombiano, reconocida por nuestra capacidad de operar en entornos desafiantes y
                por ser el motor digital de la economía local a través del transporte.
              </p>
            </div>
          </div>

          {/* Image with badge */}
          <div className="relative rounded-2xl overflow-hidden shadow-xl">
            <img
              src="https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=700&h=500&fit=crop&q=80"
              alt="Bus de transporte"
              className="w-full h-80 md:h-96 object-cover"
            />
            <div className="absolute bottom-4 left-4 bg-blue-700 text-white px-5 py-3 rounded-2xl">
              <p className="text-2xl font-black">+10k</p>
              <p className="text-sm text-blue-100">Viajeros mensuales</p>
            </div>
          </div>
        </div>
      </section>

      {/* ¿Por qué elegirnos? */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
            ¿Por qué elegir Chocó en Ruta?
          </h2>
          <p className="text-gray-500 text-sm md:text-base max-w-2xl mx-auto mb-12">
            Entendemos los desafíos únicos de nuestra región y hemos diseñado una herramienta
            que se adapta a las necesidades de nuestra gente.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {features.map((feature) => (
              <div key={feature.title} className="bg-white rounded-2xl p-7 border border-gray-100 shadow-sm text-left">
                <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-blue-700" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
}
