// src/components/MainCard.jsx   ← TO‘LIQ SHU KODNI JOYLASHTIRING!

import React from 'react';
import products from '../db.js';   // src/db.js dan oladi

const MainCard = ({ addToCart, search = "" }) => {

  // Qidiruv filtri — katta-kichik harfga qaramaydi
  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(search.toLowerCase().trim())
  );

  return (
    <section className="container mx-auto px-4 py-16 md:py-24">
      {/* Sarlavha */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-12 gap-6">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900">
          {search === "" ? "Все товары" : `Поиск: "${search}"`}
        </h2>
        <a href="#" className="text-blue-600 hover:text-blue-800 font-semibold text-lg flex items-center gap-2 transition-colors">
          Смотреть все →
        </a>
      </div>

      {/* Agar hech narsa topilmasa */}
      {filteredProducts.length === 0 ? (
        <div className="text-center py-32">
          <p className="text-3xl text-gray-500 font-medium">
            {search === "" ? "Товаров пока нет" : `По запросу "${search}" ничего не найдено`}
          </p>
        </div>
      ) : (
        /* Mahsulotlar grid */
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6 md:gap-8">
          {filteredProducts.map(product => (
            <div
              key={product.id}
              className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden cursor-pointer hover:-translate-y-3"
            >
              {/* Rasm */}
              <div className="relative w-full h-56 md:h-64 bg-gray-50 flex items-center justify-center p-6">
                <img
                  src={product.img}
                  alt={product.name}
                  loading="lazy"
                  className="max-w-full max-h-full object-contain group-hover:scale-110 transition-transform duration-500"
                />
                {product.skidka && (
                  <span className="absolute top-3 left-3 bg-red-500 text-white text-sm font-bold px-3 py-1.5 rounded-full">
                    {product.skidka}
                  </span>
                )}
              </div>

              {/* Ma'lumotlar */}
              <div className="p-5 space-y-3">
                <h3 className="font-medium text-sm md:text-base line-clamp-2 text-gray-800">
                  {product.name}
                </h3>

                <div className="space-y-1">
                  {product.oldPrice && (
                    <p className="text-sm text-gray-400 line-through">
                      {Number(product.oldPrice).toLocaleString()} сум
                    </p>
                  )}
                  <p className="font-bold text-xl md:text-2xl text-[#FF4444]">
                    {Number(product.newPrice).toLocaleString()} сум
                  </p>
                </div>

                <button
                  onClick={() => addToCart(product)}
                  className="w-full bg-[#FFBE1F] hover:bg-yellow-400 text-black font-bold py-3.5 rounded-xl shadow-md hover:shadow-xl transition-all duration-300"
                >
                  В корзину
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
      {/* POPULYAR BRENDLAR — 100% RASMLAR CHIQADI! */}
<section className="bg-[#141518] py-16">
  <div className="container mx-auto px-4">
    <div className="text-center mb-12">
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
        Популярные бренды
      </h2>
      <p className="text-gray-400 text-lg">Мы сотрудничаем только с проверенными производителями</p>
    </div>

    <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-6 md:gap-8 max-w-7xl mx-auto">
      {[
        { name: "Asus", img: "https://upload.wikimedia.org/wikipedia/commons/2/2e/ASUS_Logo.svg" },
        { name: "Avalon", img: "https://cdn.alifshop.uz/brand/avalon.png" },
        { name: "Bosch", img: "https://upload.wikimedia.org/wikipedia/commons/9/91/Bosch_Logo.svg" },
        { name: "Huawei", img: "https://upload.wikimedia.org/wikipedia/commons/1/18/Huawei_Logo.svg" },
        { name: "LG", img: "https://upload.wikimedia.org/wikipedia/commons/9/9b/LG_logo_%282015%29.svg" },
        { name: "OPPO", img: "https://upload.wikimedia.org/wikipedia/commons/2/2f/OPPO_logo.svg" },
        { name: "Philips", img: "https://upload.wikimedia.org/wikipedia/commons/9/9d/Philips_logo_new.svg" },
        { name: "Premier", img: "https://cdn.alifshop.uz/brand/premier.png" },
        { name: "Realme", img: "https://upload.wikimedia.org/wikipedia/commons/1/14/Realme_logo.svg" },
        { name: "Tecno", img: "https://upload.wikimedia.org/wikipedia/commons/5/5e/Tecno_Mobile_logo.svg" },
        { name: "vivo", img: "https://upload.wikimedia.org/wikipedia/commons/1/1e/Vivo_logo_2019.svg" },
        { name: "Apple", img: "https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg" },
        { name: "Samsung", img: "https://upload.wikimedia.org/wikipedia/commons/2/24/Samsung_Logo.svg" },
        { name: "Xiaomi", img: "https://upload.wikimedia.org/wikipedia/commons/8/8a/Xiaomi_logo.svg" },
        { name: "Artel", img: "https://upload.wikimedia.org/wikipedia/commons/7/7a/Artel_logo.svg" },
        { name: "Shivaki", img: "https://alifshop.uz/_next/image?url=%2Fbrands%2Fshivaki.png&w=256&q=75" }
      ].map((brand, index) => (
        <div
          key={index}
          className="group bg-white rounded-2xl p-6 md:p-8 flex items-center justify-center shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-110 cursor-pointer"
        >
          <img
            src={brand.img}
            alt={brand.name}
            className="w-full h-auto max-h-16 object-contain transition-all duration-500"
            loading="lazy"
          />
        </div>
      ))}
    </div>

    <div className="text-center mt-16">
      <a
        href="#"
        className="inline-flex items-center gap-3 px-10 py-5 bg-[#FFBE1F] hover:bg-yellow-500 text-black font-bold text-lg rounded-full shadow-2xl transition-all duration-300 transform hover:scale-105"
      >
        Перейти в каталог
      </a>
    </div>
  </div>
</section>
    </section>
  );
};

export default MainCard;