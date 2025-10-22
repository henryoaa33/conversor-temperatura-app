import React from 'react';

import { Tempratura } from '@/models/temperatura';

import TarjetaResultado from '@/components/TarjetaResultado';


export default function HomePage() {


  
  const temperaturaInicial: Tempratura = {
    valor: 25,
    unidad: 'Celsius',
  };



  const calcularConversiones = (temp: Tempratura): Tempratura[] => {
    const resltados: Tempratura[] = [];



    switch (temp.unidad) {
      case 'Celsius':
        resltados.push({ unidad: 'Celsius', valor: temp.valor });
        resltados.push({ unidad: 'Fahrenheit', valor: (temp.valor * 9/5) + 32 });
        resltados.push({ unidad: 'Kelvin', valor: temp.valor + 273.15 });
        break;
      


      case 'Fahrenheit':
        const celsiusDesdeF = (temp.valor - 32) * 5/9;
        resltados.push({ unidad: 'Fahrenheit', valor: temp.valor });
        resltados.push({ unidad: 'Celsius', valor: celsiusDesdeF });
        resltados.push({ unidad: 'Kelvin', valor: celsiusDesdeF + 273.15 });
        break;



      case 'Kelvin':
        const celsiusDesdeK = temp.valor - 273.15;
        resltados.push({ unidad: 'Kelvin', valor: temp.valor });
        resltados.push({ unidad: 'Celsius', valor: celsiusDesdeK });
        resltados.push({ unidad: 'Fahrenheit', valor: (celsiusDesdeK * 9/5) + 32 });
        break;
    }


    return resltados;
  };



  const conversiones = calcularConversiones(temperaturaInicial);


  
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24 bg-slate-900">
      <div className="bg-slate-800 p-8 rounded-lg shadow-xl border border-slate-700">
        <h1 className="text-3xl font-bold mb-4 text-sky-400">
          Conversor de Temperatura
        </h1>
        <p className="mb-6 text-slate-300">
          Valor inicial: {temperaturaInicial.valor}° {temperaturaInicial.unidad}
        </p>
        <h2 className="text-2xl font-semibold mb-2 text-white">
          Resultados:
        </h2>
        <ul>
          {conversiones.map((conv) => (
            <TarjetaResultado 
              key={conv.unidad} 
              unidad={conv.unidad} 
              valor={conv.valor} 
            />
          ))}
        </ul>
      </div>
    </main>
  );
}
  