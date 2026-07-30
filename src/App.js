import React from 'react';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import './App.css';
import './assets/css/responsive.css';
import './assets/css/style.css';

import WalletPage from './pages/wallet';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<WalletPage />} />
        <Route path="/wallet" element={<WalletPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;