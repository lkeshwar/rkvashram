import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Hero from './components/Hero';

function App() {
  return (
    <Router>
      <div className="app-container">

        <header className="navbar-fixed">
          <Navbar />
        </header>

        <main className="main-content">
          <Routes>
            <Route path="/" element={<Hero />} />
          </Routes>
        </main>

        <Footer />

      </div>
    </Router>
  );
}

export default App;