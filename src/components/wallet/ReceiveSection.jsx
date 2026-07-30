import React, { useState } from 'react';
import './Wallet.css';

export default function ReceiveSection({ address }) {
  const [done, setDone] = useState(false);

  const copy = async () => {
    await navigator.clipboard.writeText(address);
    setDone(true);
    setTimeout(() => setDone(false), 2000);
  };

  return (
    <div className="main-card">
      <h3>Receive ETH</h3>
      <p style={{ fontSize: 13, color: '#64748b', marginTop: -8, marginBottom: 12 }}>Share your address to receive funds</p>
      <div className="receive-row">
        <div className="receive-address-box">{address}</div>
        <button onClick={copy} className={`copy-btn ${done ? 'copied' : ''}`}>{done ? 'Copied' : 'Copy Address'}</button>
      </div>
    </div>
  );
}