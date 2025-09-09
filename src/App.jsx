import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Inbox from './pages/Inbox';
import Compose from './pages/Compose';

function App() {
  return (
    <BrowserRouter>
      <nav className="bg-blue-600 p-4 text-white flex justify-between">
        <div className="space-x-4">
          <Link to="/" className="hover:underline">Inbox</Link>
          <Link to="/compose" className="hover:underline">Compose</Link>
        </div>
        <div className="space-x-4">
          <Link to="/login" className="hover:underline">Login</Link>
          <Link to="/register" className="hover:underline">Register</Link>
        </div>
      </nav>
      <div className="max-w-3xl mx-auto p-6">
        <Routes>
          <Route path="/" element={<Inbox />} />
          <Route path="/compose" element={<Compose />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
