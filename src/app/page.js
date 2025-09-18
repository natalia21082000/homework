'use client';

import { useState, useEffect } from 'react';

export default function Home() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-yellow-50 to-green-50">

      <header className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="container mx-auto px-6 py-20 text-center">
          <h1 className="text-5xl md:text-7xl font-extrabold text-gray-800 mb-6">
            Diplodocus
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Гигантский травоядный динозавр юрского периода с длинной шеей и хлыстообразным хвостом
          </p>
        </div>
      </header>

      <main className="container mx-auto px-6 pb-20">

        <div className={`grid md:grid-cols-2 gap-8 mb-20 transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="bg-white rounded-2xl p-8 shadow-xl border border-gray-100">
            <h2 className="text-3xl font-bold text-amber-700 mb-6">📏 Размеры</h2>
            <ul className="space-y-4 text-gray-700">
              <li className="flex items-start">
                <span className="font-bold w-32">Длина:</span>
                <span>25-30 метров</span>
              </li>
              <li className="flex items-start">
                <span className="font-bold w-32">Высота:</span>
                <span>до 5 метров в бедре</span>
              </li>
              <li className="flex items-start">
                <span className="font-bold w-32">Вес:</span>
                <span>10-15 тонн</span>
              </li>
            </ul>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-xl border border-gray-100">
            <h2 className="text-3xl font-bold text-green-700 mb-6">🌍 Где жил</h2>
            <ul className="space-y-4 text-gray-700">
              <li className="flex items-start">
                <span className="font-bold w-32">Период:</span>
                <span>Поздняя юра (154-152 млн лет назад)</span>
              </li>
              <li className="flex items-start">
                <span className="font-bold w-32">Регион:</span>
                <span>Северная Америка (США)</span>
              </li>
              <li className="flex items-start">
                <span className="font-bold w-32">Среда:</span>
                <span>Леса и равнины</span>
              </li>
            </ul>
          </div>
        </div>

        <div className={`bg-white rounded-3xl p-10 shadow-2xl border border-gray-100 transition-all duration-1000 delay-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-4xl font-bold text-gray-800 mb-8 text-center">🦖 Почему диплодок уникален?</h2>
          <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed space-y-6">
            <p>
              Диплодок — один из самых узнаваемых динозавров благодаря своей экстремальной длине. Его тело было построено как мост: 
              длинная шея позволяла доставать листья с высоких деревьев, а мощный хвост служил как противовес, так и оружие для защиты.
            </p>
            <p>
              Удивительно, но несмотря на огромные размеры, мозг диплодока был размером с теннисный мяч! Это говорит о том, что он полагался 
              на инстинкты и, вероятно, жил стадами для защиты от хищников, таких как аллозавр.
            </p>
            <p>
              Интересный факт: диплодок не мог поднимать голову высоко вверх, как показывают в фильмах. Его шея была скорее горизонтальной, 
              чтобы 'выкашивать' растительность на уровне земли и чуть выше.
            </p>
          </div>
        </div>
      </main>

      <footer className={`bg-gray-800 text-white py-8 transition-all duration-1000 delay-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="container mx-auto px-6 text-center">
          <p>© 2025 Diplodocus Educational Site | Создано с ❤️ на Next.js</p>
        </div>
      </footer>
    </div>
  );
}