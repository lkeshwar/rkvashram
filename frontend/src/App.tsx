import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';

function App() {
  return (
    <Router>
      <div className="app-container">
        
        <Navbar />

        <main className="main-content">
          <Routes>
            <Route path="/" element={<h1>Home Page</h1>} />
            <Route path="/about" element={<h1>About RKV Ashram</h1>} />
          </Routes>
        </main>

        <footer className="footer">
          © 2026 RKV Ashram
        </footer>

      </div>
    </Router>
  );
}

export default App;