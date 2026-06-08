import AOS from 'aos';
import 'aos/dist/aos.css'; 
import { useEffect } from 'react';
import { Plane, PlaySquare } from "lucide-react";
import  About  from "./components/about";
import  Cabecera  from "./components/cabecera";
import  Cards  from "./components/cards";
import  Faq  from "./components/faq";
import  Hero  from "./components/hero";
import  Recommend  from "./components/recommend";
import  Plans  from "./components/plans";
import  Hand  from "./components/hand";
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import  Market  from './pages/market';
import Contact from './pages/contact';
import  News  from './pages/news';
import ContactUs from './pages/contact-us';
import Cart from './pages/cart';
import { NewDetail } from './pages/newDetail';
import { MarketDetail } from './pages/detailMarket';
import { AnimeDetails } from './pages/animeDetails';


function App() {

  useEffect(() => {
    AOS.init({
      duration: 600,     
      once: false,     
      mirror: true,      
      anchorPlacement: 'top-bottom',
    });
  }, []);

  
;
  return (
    <BrowserRouter>
      <Cabecera />
      <Routes>
        
        <Route path="/" element={
          <>
            <Hero />
            <About />
            <Cards />
            <Faq />
            <Recommend />
            <Plans />
            <Hand />
          </>
        } />
        
        
        <Route path="/market" element={<Market/>} />
          <Route path="/market/:id" element={<MarketDetail/>} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/contact/:id" element={<AnimeDetails />} />
        <Route path="/news" element={<News />} />
        <Route path="/news/:id" element={<NewDetail />} />
        <Route path="/contact-us" element={<ContactUs />} />
        <Route path="/cart" element={<Cart />} />
      </Routes>
    </BrowserRouter>
  );}

export default App
