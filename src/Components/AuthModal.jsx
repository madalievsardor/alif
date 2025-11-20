import React from 'react';

const AuthModal = ({ close }) => {
  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-50">
      <div className="bg-white rounded-3xl shadow-2xl p-8 m-4 w-full max-w-md max-h-[90vh] overflow-y-auto animate-fadeIn">
        <button
          onClick={close}
          className="absolute top-4 right-4 text-gray-600 hover:text-gray-900 text-3xl font-bold transition-colors"
        >
          ×
        </button>

        <h2 className="text-3xl md:text-4xl font-extrabold mb-8 text-center text-yellow-500 tracking-wide">
          Вход в аккаунт
        </h2>

        <form className="flex flex-col gap-6">
          <input
            type="email"
            placeholder="Email"
            className="border border-gray-300 rounded-xl px-4 py-3 md:px-5 md:py-3 text-lg focus:outline-none focus:ring-4 focus:ring-yellow-400 transition"
            autoFocus
          />
          <input
            type="password"
            placeholder="Пароль"
            className="border border-gray-300 rounded-xl px-4 py-3 md:px-5 md:py-3 text-lg focus:outline-none focus:ring-4 focus:ring-yellow-400 transition"
          />
          <button
            type="submit"
            className="bg-yellow-400 hover:bg-yellow-500 text-white font-bold py-4 rounded-xl text-lg md:text-xl shadow-md transition"
          >
            Войти
          </button>
        </form>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-20px) scale(0.95); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.4s ease forwards;
        }
      `}</style>
    </div>
  );
};

export default AuthModal;