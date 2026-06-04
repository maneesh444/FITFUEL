import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Shop from './pages/Shop';
import Cart from './pages/Cart';
import DietPlanner from './pages/DietPlanner';

function App() {
  return (
    <Router>
      <div className="app-container">
        <Navbar />
        <main className="container animate-fade-in" style={{ marginTop: '2rem' }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/diet-planner" element={<DietPlanner />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
