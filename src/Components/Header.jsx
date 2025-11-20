import React from 'react';
import { useNavigate } from 'react-router-dom';
import { CiSearch } from "react-icons/ci";
import { FaPlaneUp } from "react-icons/fa6";
import { SlBasket } from "react-icons/sl";
import { PiHeartStraight } from "react-icons/pi";
import banner from '../assets/banner.png'

const Header = ({ cartCount, search, setSearch, openAuth }) => {
  const navigate = useNavigate();

  return (
    <div className='container mx-auto px-4 py-6'>
      <header>
        <nav className='flex flex-col lg:flex-row items-center gap-6 lg:gap-10'>
          {/* Левая часть */}
          <div className='flex items-center gap-4 lg:gap-6 flex-1'>
            <img 
              src="https://marketing.uz/uploads/articles/3951/article-original.jpg"
              alt="logo" 
              className='w-24 h-20 lg:w-28 lg:h-24'
            />
            <button className='hidden md:block px-6 py-2.5 bg-[#FFBE1F] rounded-lg font-bold text-sm lg:text-base whitespace-nowrap'>
              Каталог товаров
            </button>
            {/* Поиск */}
            <div className='flex-1 max-w-md lg:max-w-lg w-full'>
              <div className='w-full h-12 bg-[#FFBE1F] rounded-lg flex items-center px-3 gap-2'>
                <input
                  type="search"
                  placeholder='Искать товары'
                  className='flex-1 h-10 rounded-md pl-4 bg-white outline-none text-sm'
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
                <CiSearch className='w-6 h-6 text-gray-700 flex-shrink-0' />
              </div>
            </div>
          </div>

          {/* Правая часть */}
          <div className='flex items-center gap-4 lg:gap-6'>
            <div className='flex items-center gap-3 lg:gap-5'>
              {/* Корзина */}
              <div className='flex flex-col gap-1 items-center cursor-pointer relative group'
                onClick={() => navigate('/cart')}
              >
                <div className='relative'>
                  <SlBasket className='w-6 h-6 lg:w-7 lg:h-7 text-gray-700 group-hover:text-yellow-500 transition-colors' />
                  {cartCount > 0 && (
                    <div className='absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center text-[10px]'>
                      {cartCount}
                    </div>
                  )}
                </div>
                <p className='text-xs lg:text-sm font-semibold text-[#505C6A]'>Корзина</p>
              </div>

              {/* Авиабилеты */}
              <div className='flex flex-col gap-1 items-center cursor-pointer'>
                <FaPlaneUp className='w-6 h-6 lg:w-7 lg:h-7 text-gray-700' />
                <p className='text-xs lg:text-sm font-semibold text-[#505C6A]'>Авиабилеты</p>
              </div>

              {/* Избранное */}
              <div className='flex flex-col gap-1 items-center cursor-pointer'>
                <PiHeartStraight className='w-6 h-6 lg:w-7 lg:h-7 text-gray-700' />
                <p className='text-xs lg:text-sm font-semibold text-[#505C6A]'>Избранное</p>
              </div>
            </div>

            {/* Кнопки */}
            <div className='flex items-center gap-3'>
              <button
                className='px-4 py-2.5 border-2 border-[#FFD671] rounded-lg font-semibold cursor-pointer text-sm lg:text-base hover:bg-[#FFD671] transition-colors whitespace-nowrap'
                onClick={openAuth}
              >
                Войти
              </button>
              <p className='text-sm lg:text-base text-[#505C6A] font-semibold hidden sm:block'>
                РУС <span className='text-[#A5B1BB]'>/UZB</span>
              </p>
            </div>
          </div>
        </nav>

        <div className="bg-white border-b border-gray-200">
  <div className="container mx-auto px-4 py-4 overflow-x-auto scrollbar-hide">
    <div className="flex items-center gap-8 whitespace-nowrap">
      <p className="text-gray-700 hover:text-[#FFBE1F] font-medium transition-colors duration-300 cursor-pointer relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-0.5 after:bg-[#FFBE1F] after:transition-all after:duration-300 hover:after:w-full">
        Смартфоны и гаджеты
      </p>
      <p className="text-gray-700 hover:text-[#FFBE1F] font-medium transition-colors duration-300 cursor-pointer relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-0.5 after:bg-[#FFBE1F] after:transition-all after:duration-300 hover:after:w-full">
        Ноутбуки и компьютеры
      </p>
      <p className="text-gray-700 hover:text-[#FFBE1F] font-medium transition-colors duration-300 cursor-pointer relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-0.5 after:bg-[#FFBE1F] after:transition-all after:duration-300 hover:after:w-full">
        ТВ и проекторы
      </p>
      <p className="text-gray-700 hover:text-[#FFBE1F] font-medium transition-colors duration-300 cursor-pointer relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-0.5 after:bg-[#FFBE1F] after:transition-all after:duration-300 hover:after:w-full">
        Аудиотехника
      </p>
      <p className="text-gray-700 hover:text-[#FFBE1F] font-medium transition-colors duration-300 cursor-pointer relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-0.5 after:bg-[#FFBE1F] after:transition-all after:duration-300 hover:after:w-full">
        Транспорт
      </p>
      <p className="text-gray-700 hover:text-[#FFBE1F] font-medium transition-colors duration-300 cursor-pointer relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-0.5 after:bg-[#FFBE1F] after:transition-all after:duration-300 hover:after:w-full">
        Техника для дома
      </p>
      <p className="text-gray-700 hover:text-[#FFBE1F] font-medium transition-colors duration-300 cursor-pointer relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-0.5 after:bg-[#FFBE1F] after:transition-all after:duration-300 hover:after:w-full">
        Техника для кухни
      </p>
      <p className="text-gray-700 hover:text-[#FFBE1F] font-medium transition-colors duration-300 cursor-pointer relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-0.5 after:bg-[#FFBE1F] after:transition-all after:duration-300 hover:after:w-full">
        Красота и уход
      </p>

      {/* Til tanlash */}
      <p className="ml-auto flex items-center gap-1 text-gray-800 font-semibold cursor-pointer">
        Ещё
        <span className="text-gray-500">▾</span>
      </p>
    </div>
  </div>
</div>

        <div className='mt-6 lg:mt-8'>
          <img 
            src={banner}
            alt="banner" 
            className='rounded-2xl'
          />
        </div>
      </header>
    </div>
  );
};

export default Header;