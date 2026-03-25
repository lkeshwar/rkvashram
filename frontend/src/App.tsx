import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Hero from './components/Hero';
import ImpactReflections from './components/ImpactReflections';
// import Inspiration from './components/Inspiration';
import BiographyDetail from './components/BiographyDetail';
import Events from './components/Events';
import VishwaBhavaikyaBhavana from './components/VishwaBhavaikyaBhavana';
import Donate from './components/Donate';

function App() {
  return (
    <Router>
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
                  <ImpactReflections />
                  {/* <Inspiration/> */}
                  <Events />
                </>
              }
            />
            <Route path="/biography/:id" element={<BiographyDetail />} />
            <Route path="/vishwa-bhavaikya-bhavana" element={<VishwaBhavaikyaBhavana />} />
            <Route path="/donate" element={<Donate />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
}

export default App;