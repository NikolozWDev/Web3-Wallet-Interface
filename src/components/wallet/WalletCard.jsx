import React from 'react';
import './Wallet.css';

export default function WalletCard({ address, balance, onRefresh }) {
  const snippet = address ? `${address.slice(0, 6)}...${address.slice(-4)}` : '';

  return (
    <div className="sidebar-card">
      <h3>Your Wallet</h3>
      <div className="sidebar-label">Address</div>
      <div className="sidebar-value">{snippet}</div>
      <div className="sidebar-label">Full Address</div>
      <div className="sidebar-value" style={{ fontSize: 11 }}>{address}</div>
      <div className="sidebar-label">Balance</div>
      <div className="sidebar-balance">{Number(balance).toFixed(4)}</div>
      <div className="sidebar-balance-label">ETH</div>
      <button className="sidebar-btn" onClick={onRefresh}>Refresh Balance</button>
    </div>
  );
}