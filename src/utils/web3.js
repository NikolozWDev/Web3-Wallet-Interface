import Web3 from 'web3';

let instance = null;

function getInstance() {
  if (instance) return instance;
  if (window.ethereum) {
    instance = new Web3(window.ethereum);
  }
  return instance;
}

export async function requestAccount() {
  if (!window.ethereum) throw new Error('MetaMask missing');
  const list = await window.ethereum.request({ method: 'eth_requestAccounts' });
  return list[0];
}

export async function fetchBalance(address) {
  const w = getInstance();
  const wei = await w.eth.getBalance(address);
  return w.utils.fromWei(wei, 'ether');
}

export async function pushTransaction(from, to, ethAmount) {
  const w = getInstance();
  const wei = w.utils.toWei(String(ethAmount), 'ether');
  const params = { from, to, value: w.utils.toHex(wei) };
  return window.ethereum.request({ method: 'eth_sendTransaction', params: [params] });
}

export function onAccountSwitch(fn) {
  window.ethereum?.on('accountsChanged', (accs) => fn(accs[0] || null));
}

export function validateEthAddress(addr) {
  const w = getInstance();
  return w ? w.utils.isAddress(addr) : false;
}