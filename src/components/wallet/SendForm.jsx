import React, { useState } from 'react';
import './Wallet.css';

export default function SendForm({ onSend, busy }) {
  const [dest, setDest] = useState('');
  const [val, setVal] = useState('');

  const submit = (e) => {
    e.preventDefault();
    if (dest && val) onSend(dest, val);
  };

  return (
    <div className="main-card">
      <h3>Send ETH</h3>
      <form onSubmit={submit}>
        <div className="form-row">
          <div className="form-group">
            <label>Recipient Address</label>
            <input value={dest} onChange={(e) => setDest(e.target.value)} placeholder="Enter Ethereum address" disabled={busy} />
          </div>
          <div className="form-group" style={{ maxWidth: 160 }}>
            <label>Amount (ETH)</label>
            <input type="number" value={val} onChange={(e) => setVal(e.target.value)} placeholder="0.0000" step="0.0001" min="0" disabled={busy} />
          </div>
          <button type="submit" className="send-btn" disabled={busy}>{busy ? 'Sending...' : 'Send'}</button>
        </div>
      </form>
    </div>
  );
}