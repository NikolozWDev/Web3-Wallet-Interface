import React, { useEffect, useRef, useCallback } from 'react';
import useWeb3 from '../../hooks/useWeb3';
import WalletCard from '../../components/wallet/WalletCard';
import SendForm from '../../components/wallet/SendForm';
import ReceiveSection from '../../components/wallet/ReceiveSection';
import Layout from '../../components/Layout';
import '../../components/wallet/Wallet.css';

export default function WalletPage() {
  const { wallet, balance, busy, message, hash, msgType, connect, disconnect, send, refresh } = useWeb3();
  const tried = useRef(false);

  const autoConnect = useCallback(() => {
    if (!window.ethereum) return;
    if (wallet) return;
    if (tried.current) return;
    tried.current = true;
    window.ethereum.request({ method: 'eth_accounts' }).then((accs) => {
      if (accs.length) connect();
    }).catch(() => {});
  }, [wallet, connect]);

  useEffect(() => { autoConnect(); }, [autoConnect]);

  if (!window.ethereum) {
    return (
      <Layout>
        <div className="wallet-page">
          <div className="no-metamask-box">
            <h2>MetaMask Not Found</h2>
            <p>Please install MetaMask to continue</p>
            <a href="https://metamask.io/download/" target="_blank" rel="noreferrer">Install MetaMask</a>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="wallet-page">
        <h1 className="wallet-title">Ethereum Wallet</h1>
        <p className="wallet-subtitle">Manage your ETH, send and receive funds securely</p>

        {!wallet ? (
          <div className="connect-area">
            <h2>Connect Your Wallet</h2>
            <p>Link your MetaMask wallet to get started</p>
            <button className="connect-btn" onClick={connect} disabled={busy}>
              {busy ? 'Connecting...' : 'Connect MetaMask'}
            </button>
            {message && <div className={msgType === 'ok' ? 'msg-ok' : 'msg-error'}>{message}</div>}
          </div>
        ) : (
          <>
            <div className="wallet-layout">
              <div className="wallet-sidebar">
                <WalletCard address={wallet} balance={balance} onRefresh={refresh} />
                <div className="sidebar-card">
                  <h3>Network</h3>
                  <div className="sidebar-network">
                    <span className="network-dot"></span>
                    Ethereum Mainnet
                  </div>
                </div>
              </div>
              <div className="wallet-main">
                <SendForm onSend={send} busy={busy} />
                <ReceiveSection address={wallet} />
                <div className="main-card">
                  <h3>Recent Activity</h3>
                  {hash ? (
                    <ul className="activity-list">
                      <li className="activity-item">
                        <div className="activity-icon send">↗</div>
                        <div className="activity-details">
                          <div className="activity-type">Sent ETH</div>
                          <div className="activity-hash">{hash.slice(0, 20)}...</div>
                        </div>
                        <div className="activity-time">Just now</div>
                      </li>
                    </ul>
                  ) : (
                    <p style={{ fontSize: 13, color: '#94a3b8', textAlign: 'center', padding: '20px 0' }}>
                      No transactions yet
                    </p>
                  )}
                </div>
              </div>
            </div>
            {message && !hash && <div className={msgType === 'ok' ? 'msg-ok' : 'msg-error'}>{message}</div>}
            {hash && (
              <div className="msg-ok">
                Transaction Sent — <a href={`https://etherscan.io/tx/${hash}`} target="_blank" rel="noreferrer">View on Etherscan</a>
              </div>
            )}
            <div className="disconnect-wrap">
              <button className="disconnect-btn" onClick={disconnect}>Disconnect Wallet</button>
            </div>
          </>
        )}
      </div>
    </Layout>
  );
}