import React, { useContext } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import BuyCredit from './pages/BuyCredit';
import Result from './pages/Result';
import Footer from './components/Footer';
import Login from './components/Login';
import {AppContext} from './context/AppContext';
  import { ToastContainer } from 'react-toastify';

function App() {

  const {showLogin} = useContext(AppContext)
  
  return (
    <div className="min-h-screen px-0 sm:px-10 md:px-14 lg:px-0 bg-gradient-to-r from-gray-500 to-gray-900 text-white">
      <ToastContainer position='bottom-right'/>
      <Navbar />
      {showLogin && <Login />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/buy" element={<BuyCredit />} />
        <Route path="/result" element={<Result />} />
      </Routes>
      <Footer/>
    </div>
  );
}

export default App;
