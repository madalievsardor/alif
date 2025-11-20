// src/components/CartPage.jsx

import React from 'react';
import { useCart } from './CartContext.jsx';
import { Trash2, Plus, Minus } from 'lucide-react';

const CartPage = () => {
  const { cart, removeFromCart, updateQuantity, clearCart } = useCart();

  // Agar savat bo‘sh bo‘lsa
  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center py-20">
        <div className="text-center">
          <div className="w-32 h-32 mx-auto mb-8 bg-gray-200 rounded-full flex items-center justify-center">
            <span className="text-6xl">Shopping Cart</span>
          </div>
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Корзина пуста</h2>
          <p className="text-xl text-gray-600 mb-8">Добавьте товары из каталога</p>
          <a href="/" className="px-10 py-5 bg-[#FFBE1F] hover:bg-yellow-500 text-black font-bold text-lg rounded-xl transition-all shadow-lg hover:shadow-xl">
            Перейти в каталог
          </a>
        </div>
      </div>
    );
  }

  // Jami narxni hisoblash
  const totalPrice = cart.reduce((sum, item) => sum + item.newPrice * item.quantity, 0);

  return (
    <div className="container mx-auto px-4 py-12 md:py-20 max-w-7xl">
      <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-10">
        Корзина ({cart.length} товар{cart.length > 1 ? 'ов' : ''})
      </h1>

      <div className="space-y-6">
        {cart.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 p-6 md:p-8 border border-gray-100"
          >
            <div className="flex flex-col lg:flex-row items-start lg:items-center gap-6">
              {/* Rasm */}
              <div className="w-28 h-28 lg:w-36 lg:h-36 bg-gray-100 rounded-xl flex items-center justify-center flex-shrink-0 overflow-hidden">
                <img
                  src={item.img || "https://via.placeholder.com/300x300/F3F4F6/9CA3AF?text=No+Image"}
                  alt={item.name}
                  className="w-full h-full object-contain p-4"
                />
              </div>

              {/* Ma'lumot */}
              <div className="flex-1 min-w-0">
                <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-3 line-clamp-2">
                  {item.name}
                </h3>

                <div className="flex flex-wrap items-center gap-4 text-lg">
                  {item.oldPrice && (
                    <span className="text-gray-400 line-through">
                      {(item.oldPrice * item.quantity).toLocaleString()} сум
                    </span>
                  )}
                  <span className="text-2xl font-bold text-[#FF4444]">
                    {(item.newPrice * item.quantity).toLocaleString()} сум
                  </span>
                  {item.skidka && (
                    <span className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                      {item.skidka}
                    </span>
                  )}
                </div>
              </div>

              {/* Miqdor va o‘chirish */}
              <div className="flex items-center gap-4">
                {/* + / – tugmalari */}
                <div className="flex items-center bg-gray-100 rounded-xl overflow-hidden">
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    className="p-3 hover:bg-gray-200 transition-colors"
                    disabled={item.quantity <= 1}
                  >
                    <Minus className="w-5 h-5" />
                  </button>
                  <span className="px-6 py-2 font-bold text-lg min-w-16 text-center">
                    {item.quantity}
                  </span>
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    className="p-3 hover:bg-gray-200 transition-colors"
                  >
                    <Plus className="w-5 h-5" />
                  </button>
                </div>

                {/* O‘chirish */}
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="p-3 bg-red-50 hover:bg-red-100 rounded-xl transition-all"
                  title="Удалить"
                >
                  <Trash2 className="w-6 h-6 text-red-600" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Jami va tugmalar */}
      <div className="mt-12 bg-gradient-to-br from-yellow-50 via-orange-50 to-amber-50 rounded-3xl p-8 md:p-10 border-2 border-dashed border-yellow-300">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8">
          <div>
            <p className="text-xl text-gray-600 mb-2">Итого к оплате</p>
            <p className="text-5xl md:text-6xl font-bold text-gray-900">
              {totalPrice.toLocaleString()} сум
            </p>
            <p className="text-lg text-gray-600 mt-3">
              {cart.length} товар{cart.length > 1 ? 'ов' : ''} • {cart.reduce((s, i) => s + i.quantity, 0)} шт
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto">
            <button
              onClick={clearCart}
              className="px-8 py-4 bg-gray-200 hover:bg-gray-300 text-gray-700 font-bold rounded-xl transition-all"
            >
              Очистить корзину
            </button>
            <button className="px-12 py-5 bg-[#FFBE1F] hover:bg-yellow-500 text-black font-bold text-xl rounded-xl shadow-2xl hover:shadow-3xl transition-all transform hover:scale-105">
              Оформить заказ
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;