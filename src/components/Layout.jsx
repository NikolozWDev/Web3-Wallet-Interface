import React from 'react';
import Header from './header/index';

export default function Layout({ children }) {
  return (
    <>
      <Header />
      {children}
    </>
  );
}