import React from 'react';

export default function Logo({ className = "h-12" }) {
  return (
    <img
      src="/recursos/logo.svg"
      alt="Transprogreso del Chocó - 60 Años"
      className={className}
    />
  );
}
