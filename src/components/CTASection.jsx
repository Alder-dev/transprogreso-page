import React from 'react';
import { Link } from 'react-router-dom';
import { Search } from 'lucide-react';

export default function CTASection() {
  return (
    <section className="py-16 px-4" style={{background: 'linear-gradient(135deg, #bfdbfe 0%, #dbeafe 100%)'}}>
      <div className="max-w-3xl mx-auto">
        <div
          className="rounded-3xl p-10 md:p-14 text-white text-center relative overflow-hidden"
          style={{background: 'linear-gradient(135deg, #1d4ed8 0%, #2563eb 60%, #1e40af 100%)'}}
        >
          {/* Decorative circles */}
          <div className="absolute -top-10 -left-10 w-36 h-36 rounded-full bg-white/10" />
          <div className="absolute -bottom-8 -right-8 w-44 h-44 rounded-full bg-white/10" />

          <h2 className="text-2xl md:text-3xl font-bold mb-3 relative z-10">
            ¿Listo para tu próximo viaje?
          </h2>
          <p className="text-blue-100 text-sm md:text-base mb-8 relative z-10">
            Descubre la forma más fácil y rápida de viajar por el departamento. Tu destino
            está a solo unos clics.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center relative z-10">
            <Link
              to="/pasajes"
              id="cta-buscar-pasajes"
              className="bg-white text-blue-700 hover:bg-blue-50 font-semibold px-8 py-3 rounded-xl transition-all duration-200 flex items-center justify-center gap-2"
            >
              <Search className="w-4 h-4" />
              Buscar pasajes
            </Link>
            <Link
              to="/contacto"
              id="cta-contactanos"
              className="border-2 border-white text-white hover:bg-white hover:text-blue-700 font-semibold px-8 py-3 rounded-xl transition-all duration-200 flex items-center justify-center"
            >
              Contáctanos
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
