import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useEffect } from 'react';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import Home from './pages/Home';
import Services from './pages/Services';
import MaintenancePlans from './pages/MaintenancePlans';
import OpeningClosing from './pages/OpeningClosing';
import About from './pages/About';
import WaterTesting from './pages/WaterTesting';
import FAQ from './pages/FAQ';
import ServiceArea from './pages/ServiceArea';
import Contact from './pages/Contact';

function ScrollToTop() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return null;
}

function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen bg-sky">
        <Navigation />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<Services />} />
            <Route path="/maintenance-plans" element={<MaintenancePlans />} />
            <Route path="/opening-closing" element={<OpeningClosing />} />
            <Route path="/about" element={<About />} />
            <Route path="/water-testing" element={<WaterTesting />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/service-area" element={<ServiceArea />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
