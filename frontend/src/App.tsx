import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Hero from './components/Hero';
import ImpactReflections from './components/ImpactReflections';
import Inspiration from './components/Inspiration';
import BiographyDetail from './components/BiographyDetail';
import Events from './components/Events';
import VishwaBhavaikyaBhavana from './components/VishwaBhavaikyaBhavana';
import Donate from './components/Donate';
import RamakrishnaOrder from './components/RamakrishnaOrder';
import HubballiMath from './components/HubballiMath';
import SpiritualDiscourse from './components/SpiritualDiscourse';
import Education from './components/Education';
import HumanExcellence from './components/HumanExcellence';
import RuralDevelopment from './components/RuralDevelopment';
import Goshala from './components/Goshala';
import Contact from './components/Contact';

function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="app-container">
        <header className="navbar-fixed">
          <Navbar />
        </header>

        <main className="main-content">
          <Routes>
            <Route
              path="/"
              element={
                <>
                  <Hero />
                  <Inspiration />
                  <ImpactReflections />
                  <Events />
                </>
              }
            />
            <Route path="/biography/:id" element={<BiographyDetail />} />
            <Route path="/vishwa-bhavaikya-bhavana" element={<VishwaBhavaikyaBhavana />} />
            <Route path="/donate" element={<Donate />} />
            <Route path="/ramakrishna-order" element={<RamakrishnaOrder />} />
            <Route path="/hubballi-math" element={<HubballiMath />} />
            <Route path="/spiritual-discourse" element={<SpiritualDiscourse />} />
            <Route path="/education" element={<Education />} />
            <Route path="/human-excellence" element={<HumanExcellence />} />
            <Route path="/rural-development" element={<RuralDevelopment />} />
            <Route path="/goshala" element={<Goshala />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
}

export default App;