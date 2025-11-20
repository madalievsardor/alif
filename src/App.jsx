import React, { useState } from 'react';
import Header from './Components/Header.jsx';
import MainCard from './Components/MainCard.jsx';
import MainBrand from './Components/MainBrand.jsx';
import MainInformation from './Components/MainInformation.jsx';
import Footer from './Components/Footer.jsx';
import AuthModal from './Components/AuthModal.jsx';
import { useCart } from './Components/CartContext.jsx';

const App = () => {
  const { cart, addToCart } = useCart();
  const [search, setSearch] = useState('');
  const [authOpen, setAuthOpen] = useState(false);

  return (
    <>
      <Header 
        cartCount={cart.length} 
        search={search} 
        setSearch={setSearch} 
        openAuth={() => setAuthOpen(true)} 
      />
      <MainCard addToCart={addToCart} search={search} />
      <MainBrand />
      <MainInformation />
      <Footer />
      {authOpen && <AuthModal close={() => setAuthOpen(false)} />}
    </>
  );
};

export default App;
