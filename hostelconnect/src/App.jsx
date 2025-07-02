/* src/App.jsx */
import React from 'react';
// 1. Import Outlet from our new tool. This is the "empty space" for our pages.
import { Outlet } from 'react-router-dom';
import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';

function App() {
  return (
    <>
      <Navbar />
      <main>
        {/* 2. Outlet will render the correct page based on the URL. */}
        <Outlet />
      </main>
      <Footer />
    </>
  );
}

export default App;
