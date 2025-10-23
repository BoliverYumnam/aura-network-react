import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Brands from './pages/Brands';
import Learn from './pages/Learn';
import WorkWithMe from './pages/WorkWithMe';
import './styles/style.css';
import './styles/components.css';
import './styles/responsive.css';

const App: React.FC = () => {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/brands" element={<Brands />} />
        <Route path="/learn" element={<Learn />} />
        <Route path="/work-with-me" element={<WorkWithMe />} />
      </Routes>
      <Footer />
    </>
  );
};

export default App;
