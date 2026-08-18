# Web3 Wallet Interface:

A browser-based Ethereum wallet interface built with React and Web3.js. Connects to MetaMask for viewing account balances and transferring ETH.

**Live Demo:** [https://nikolozwdev.github.io/Web3-Wallet-Interface/](https://nikolozwdev.github.io/Web3-Wallet-Interface/)

## Features:

- Connects to MetaMask through the Ethereum Provider API
- Displays the active account address in both shortened and full formats
- Fetches and displays the on-chain ETH balance with a manual refresh option
- Sends ETH to any valid address with client-side validation before the transaction reaches MetaMask
- Provides a receive view with the full wallet address and a copy button
- Handles errors for missing MetaMask, invalid addresses, insufficient funds, and user-cancelled transactions
- Two-column responsive layout that adjusts to smaller viewports

## Built With:

- React
- Web3.js
- React Router
- Bootstrap
- MetaMask Provider API