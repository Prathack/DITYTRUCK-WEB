import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { BookingProvider } from './context/BookingContext.jsx';
import AppRoutes from './routes/AppRoutes.jsx';

function App() {
  return (
    <BrowserRouter>
      <BookingProvider>
        <div className="bg-navy-dark min-h-screen text-white font-inter overflow-x-hidden selection:bg-[#FF6A00] selection:text-white">
          <Navbar />
          <main>
            <AppRoutes />
          </main>
          <Footer />
        </div>
      </BookingProvider>
    </BrowserRouter>
  );
}

export default App;
