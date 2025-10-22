import React from 'react';
import { Tempratura } from '@/models/temperatura';

const TarjetaResultado = ({ unidad, valor }: Tempratura) => {
  return (
    <li className="text-lg text-slate-300">
      {unidad}: <strong className="font-bold text-white">{valor.toFixed(2)}</strong>
    </li>
  );
};

export default TarjetaResultado;