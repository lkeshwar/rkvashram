import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

function App() {
  return (
    <Router>
      <div className="app-container">
        
        <Navbar />

        <main className="main-content">
          <Routes>
            <Route path="/" element={<h1>Home Page</h1>} />
          </Routes>
        </main>

        <footer className="footer">
        <Footer />
       </footer>

      </div>
    </Router>
  );
}

export default App;