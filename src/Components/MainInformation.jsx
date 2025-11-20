import React from 'react';
import iphone from '../assets/iphone.png'

const AppDownloadSection = () => {
  return (
    <section className="bg-gray-50 py-16 md:py-24 overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
          
          {/* 1. Telefon rasmi */}
          <div className="relative flex justify-center lg:justify-end">
            <div className="relative">
              {/* Telefon ramkasi */}
              <div className="w-64 md:w-80 lg:w-96">
                <img 
                  src={iphone}
                  alt=""
                  className="w-[800px]"
                />
              </div>
              {/* Kichik dekorativ element */}
              <div className="absolute -top-6 -left-6 w-24 h-24 bg-pink-500 rounded-full opacity-20 blur-3xl"></div>
              <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-yellow-400 rounded-full opacity-20 blur-3xl"></div>
            </div>
          </div>

          {/* 2. Matn va do'konlar */}
          <div className="text-center lg:text-left space-y-8">
            <div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
                Выгодные предложения<br />
                <span className="">всегда рядом</span>
              </h2>
              <p className="mt-4 text-lg md:text-xl text-gray-600 font-medium">
                Заказывайте через приложение alif shop,<br />
                узнайте о выгодных предложениях быстрее всех
              </p>
            </div>

<div className="flex items-center gap-3 md:gap-4">
  {/* Google Play */}
  <a
    href="#"
    className="flex items-center bg-black text-white px-3 py-2 rounded-lg shadow-md hover:shadow-lg transition-all hover:scale-105"
  >
    <svg className="w-7 h-7 mr-2" viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.5 8.5l-5.5-3.2v12.4l5.5-3.2c1.2-.7 1.2-2.4 0-3.1z"/>
      <path d="M12 18.2l-7.5 4.3V1.5l7.5 4.3z"/>
      <path fill="#EA4335" d="M12 5.8L4.5 1.5v21l7.5-4.3z"/>
      <path fill="#FBBC05" d="M12 5.8l7.5-4.3v21l-7.5-4.3z"/>
    </svg>
    <div className="text-left leading-tight">
      <div className="text-[10px] opacity-80">GET IT ON</div>
      <div className="text-sm font-bold">Google Play</div>
    </div>
  </a>

  {/* App Store */}
  <a
    href="#"
    className="flex items-center bg-black text-white px-3 py-2 rounded-lg shadow-md hover:shadow-lg transition-all hover:scale-105"
  >
    <svg className="w-7 h-7 mr-2" viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.7 8c-.4-1.8-1.5-3.4-3-4.3-1.6-.9-3.5-.6-4.8.8-.5.5-1 .5-1.5 0C8 3.1 6.1 2.8 4.5 3.7 2.9 4.6 2 6.4 2.3 8.3c.4 2.3 1.9 5.7 4.7 8 .9.7 1.9 1.4 3 1.9.4.2.9.1 1.2-.3.3-.4.7-.5 1.1-.4.5.1 1 .1 1.4-.2 1.3-.8 2.3-1.8 3-3.1.7-1.3 1-2.6.9-4-.1-1-.6-2-1.9-2.7z"/>
      <path d="M15.5 5.5c.8-.9 1.3-2.2.9-3.5-1.3.1-2.8 1-3.6 2.1-.7.9-1.3 2.2-.9 3.4 1.4-.1 2.9-1 3.6-2z"/>
    </svg>
    <div className="text-left leading-tight">
      <div className="text-[10px] opacity-80">Download on the</div>
      <div className="text-sm font-bold">App Store</div>
    </div>
  </a>

  {/* AppGallery */}
  <a
    href="#"
    className="flex items-center bg-black text-white px-3 py-2 rounded-lg shadow-md hover:shadow-lg transition-all hover:scale-105"
  >
    <div className="w-7 h-7 bg-red-600 rounded mr-2 flex items-center justify-center">
      <span className="text-white font-black text-lg">H</span>
    </div>
    <div className="text-left leading-tight">
      <div className="text-[10px] opacity-80">AVAILABLE ON</div>
      <div className="text-sm font-bold">AppGallery</div>
    </div>
  </a>
</div>
          </div>

          {/* 3. QR kod */}
          <div className="flex flex-col items-center lg:items-start">
            <div className="bg-white p-6 rounded-3xl shadow-2xl border-8 border-gray-100">
              <img 
                src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=https://alifshop.uz"
                alt="QR kod alif shop"
                className="w-48 h-48 md:w-56 md:h-56"
              />
            </div>
            <p className="mt-6 text-lg md:text-xl text-gray-600 font-medium text-center lg:text-left max-w-xs">
              Наведите камеру на QR-код,<br />
              чтобы скачать приложение
            </p>
          </div>
        </div>

        {/* Pastdagi matnli bloklar */}
        <div className="mt-20 md:mt-32 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            {
              title: "alif shop",
              desc: "alifshop.uz — маркетплейс, предоставляющий возможность покупателям приобрести широкий спектр товаров быстро и с удобством. На alifshop.uz вы сможете найти смартфон, компьютер, планшет, бытовую технику и многое другое.",
              link: "Показать все ↓"
            },
            {
              title: "Телефоны в рассрочку",
              desc: "Сегодня, в эпоху высоких технологий, смартфон стал неотъемлемой частью нашей повседневной жизни. Благодаря приложениям и техническим параметрам современных телефонов, смартфоны часто заменяют нам компьютер, телевизор и даже кошелёк.",
              link: "Показать все ↓"
            },
            {
              title: "Ноутбуки в рассрочку",
              desc: "ПК дают нам возможность качественно выполнять нашу работу и одновременно скрасить наш досуг. К примеру, при помощи ноутбука можно оперативно работать из любой точки мира, выполняя самую разную работу, начиная от написания текстов и заканчивая монтажом видео.",
              link: "Показать все ↓"
            },
            {
              title: "Техника в рассрочку",
              desc: "Помимо электроники, на нашем маркетплейсе имеется широкий ассортимент бытовой техники: газовые плиты, грили, холодильники, стиральные машины, утюги, кондиционеры и много других полезных товаров для дома.",
              link: "Показать все ↓"
            }
          ].map((item, index) => (
            <div key={index} className="group p-8 rounded-3xl transition-all duration-300">
              <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-4 transition-colors">
                {item.title}
              </h3>
              <p className="text-gray-600 text-base md:text-lg leading-relaxed mb-6 line-clamp-5">
                {item.desc}
              </p>
              <a href="#" className="text-blue-600 font-semibold text-lg hover:text-yellow-500 transition-colors inline-flex items-center gap-2 group">
                {item.link}
                <span className="group-hover:translate-x-2 transition-transform">→</span>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AppDownloadSection;