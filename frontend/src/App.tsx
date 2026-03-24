import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Hero from './components/Hero';
import ImpactReflections from './components/ImpactReflections';
// import Inspiration from './components/Inspiration';
import BiographyDetail from './components/BiographyDetail';
import Events from './components/Events';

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
          </Routes>

          <Routes>
            <Route path="/" element={<Hero />} />
            <Route path="/biography/:id" element={<BiographyDetail />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
}

export default App;