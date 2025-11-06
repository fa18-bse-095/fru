import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Banner from './components/Banner/Banner';
import Footer from './components/Footer/Footer';
import Al from './components/Login/Al';
import Menu from './components/menu/Menu';
import Navbar from './components/Navbar/Navbar';
import Home from './components/pages/Home';
import "./index.css";

// import kite from "../src/Assets/pa.png";


const App = () => {
  return (
    // here class dont any need 
    <main className="overflow-hidden lo"> 

    <BrowserRouter>
     
        <Navbar />
        

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Menu />} />
          <Route path="/about" element={<Banner />} />
          <Route path="/contact" element={<Al/>} />
        </Routes>


        <Footer/>
      
    </BrowserRouter>
    </main>
  );
};

export default App;
