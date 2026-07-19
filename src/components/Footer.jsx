import React from 'react';
import { Link } from 'react-router-dom';
import { Twitter, Instagram } from 'lucide-react';
import Logo from './Logo';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100 pt-12 pb-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
          {/* Brand */}
          <div className="col-span-1">
            <Logo className="h-12 mb-4" />
            <p className="text-sm text-gray-500 leading-relaxed">
              Facilitando la movilidad y conexión en todo el departamento del Chocó.
              Tecnología local para gente local.
            </p>
          </div>

          {/* Compañía */}
          <div>
            <h4 className="text-green-700 font-semibold text-sm mb-4">Compañía</h4>
            <ul className="space-y-2">
              {[
                { name: 'Inicio', path: '/' },
                { name: 'Sobre nosotros', path: '/sobre-nosotros' },
                { name: 'Mis viajes', path: '/mis-viajes' },
                { name: 'Pasajes', path: '/pasajes' },
                { name: 'Contacto', path: '/contacto' },
              ].map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm text-gray-600 hover:text-blue-700 transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Soporte */}
          <div>
            <h4 className="text-green-700 font-semibold text-sm mb-4">Soporte</h4>
            <ul className="space-y-2">
              {['Ayuda', 'Términos y Condiciones', 'Política de Privacidad'].map((item) => (
                <li key={item}>
                  <Link
                    to="/contacto"
                    className="text-sm text-gray-600 hover:text-blue-700 transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Síguenos */}
          <div>
            <h4 className="text-green-700 font-semibold text-sm mb-4">Síguenos</h4>
            <div className="flex gap-3">
              <a
                href="#"
                className="w-10 h-10 bg-green-700 text-white rounded-lg flex items-center justify-center hover:bg-green-800 transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-green-700 text-white rounded-lg flex items-center justify-center hover:bg-green-800 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-100 pt-6 flex flex-col md:flex-row justify-between items-center gap-2">
          <p className="text-xs text-gray-500">
            © 2026 Transprogreso del Chocó. Todos los derechos reservados.
          </p>
          <p className="text-xs text-gray-500 flex items-center gap-1">
            Hecho con <span className="text-red-500">♥</span> en el Chocó
          </p>
        </div>
      </div>
    </footer>
  );
}
