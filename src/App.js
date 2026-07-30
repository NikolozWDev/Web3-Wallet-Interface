import React from 'react';
import { HashRouter, Routes, Route } from "react-router-dom";
import './App.css';
import './assets/css/responsive.css';
import './assets/css/style.css';

import WalletPage from './pages/wallet';

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<WalletPage />} />
        <Route path="/wallet" element={<WalletPage />} />
      </Routes>
    </HashRouter>
  );
}

export default App;