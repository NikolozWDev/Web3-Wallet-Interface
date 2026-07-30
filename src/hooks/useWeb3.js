import { useState, useEffect, useCallback } from 'react';
import { requestAccount, fetchBalance, pushTransaction, onAccountSwitch, validateEthAddress } from '../utils/web3';

export default function useWeb3() {
  const [wallet, setWallet] = useState(null);
  const [balance, setBalance] = useState('0');
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState(null);
  const [hash, setHash] = useState(null);
  const [msgType, setMsgType] = useState('error');

  const connect = useCallback(async () => {
    setBusy(true);
    setMessage(null);
    setHash(null);
    try {
      const acc = await requestAccount();
      setWallet(acc);
      const bal = await fetchBalance(acc);
      setBalance(bal);
    } catch (e) {
      setMsgType('error');
      setMessage(e.message);
    } finally {
      setBusy(false);
    }
  }, []);

  const disconnect = useCallback(() => {
    setWallet(null);
    setBalance('0');
    setHash(null);
    setMessage(null);
    setBusy(false);
    setMsgType('error');
  }, []);

  const send = useCallback(async (to, amount) => {
    setBusy(true);
    setMessage(null);
    setHash(null);
    try {
      if (!wallet) {
        setMsgType('error');
        throw new Error('Please connect your wallet first');
      }
      if (!to.trim()) {
        setMsgType('error');
        throw new Error('Recipient address is empty');
      }
      if (!validateEthAddress(to)) {
        setMsgType('error');
        throw new Error('The recipient address is not a valid Ethereum address');
      }
      if (!amount || isNaN(amount) || Number(amount) <= 0) {
        setMsgType('error');
        throw new Error('Please enter a valid amount greater than zero');
      }
      if (Number(amount) > Number(balance)) {
        setMsgType('error');
        throw new Error(`Insufficient funds. You have ${Number(balance).toFixed(4)} ETH`);
      }
      const tx = await pushTransaction(wallet, to, amount);
      setHash(tx);
      setMsgType('ok');
      setMessage('Transaction sent successfully');
      const bal = await fetchBalance(wallet);
      setBalance(bal);
    } catch (e) {
      if (e.code === 4001) {
        setMsgType('error');
        setMessage('Transaction was cancelled');
      } else {
        setMsgType('error');
        setMessage(e.message);
      }
    } finally {
      setBusy(false);
    }
  }, [wallet, balance]);

  const refresh = useCallback(async () => {
    if (!wallet) return;
    try {
      const bal = await fetchBalance(wallet);
      setBalance(bal);
    } catch (e) {
      setMsgType('error');
      setMessage('Could not refresh balance');
    }
  }, [wallet]);

  useEffect(() => {
    onAccountSwitch((acc) => {
      if (!acc) {
        disconnect();
      }
    });
  }, [disconnect]);

  return { wallet, balance, busy, message, hash, msgType, connect, disconnect, send, refresh };
}