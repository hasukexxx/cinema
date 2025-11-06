
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import LoginPage from './pages/admin/LoginPage';
import AdminPage from './pages/admin/AdminPage';
import IndexPage from './pages/guest/IndexPage';
import HallPage from './pages/guest/HallPage';
import PaymentPage from './pages/guest/PaymentPage';
import TicketPage from './pages/guest/TicketPage';

function App() {
  return (
    <Router>
      <Routes>
        {/* Гостевая зона */}
        <Route path="/" element={<IndexPage />} />
        <Route path="/hall" element={<HallPage />} />
        <Route path="/payment" element={<PaymentPage />} />
        <Route path="/ticket" element={<TicketPage />} />

        {/* Админка */}
        <Route path="/admin/login" element={<LoginPage />} />
        <Route path="/admin" element={<AdminPage />} />
      </Routes>
    </Router>
  );
}

export default App;