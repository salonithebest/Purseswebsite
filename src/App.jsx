import './App.css';
import Header from './components/Header';
import Footer from './components/Footer';
import { Outlet } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { useState } from 'react';
import Sidebar from './components/Sidebar'; // Create this component to show cart

function App() {
  const [isSidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => setSidebarOpen(prev => !prev);

  return (
    <CartProvider>
      <Header onCartClick={toggleSidebar} />
      <Sidebar isOpen={isSidebarOpen} onClose={() => setSidebarOpen(false)} />
      <main>
        <Outlet />
      </main>
      <Footer />
    </CartProvider>
  );
}

export default App;
