import React from 'react';
import { Routes, Route } from 'react-router-dom';
import HeroNew from '../components/HeroNew.jsx';
import FleetShowcase from '../components/FleetShowcase.jsx';
import RoutesSection from '../components/RoutesSection.jsx';
import PriceComparison from '../components/PriceComparison.jsx';
import AIPriceAnalysis from '../components/AIPriceAnalysis.jsx';
import Features from '../components/Features.jsx';
import TestimonialsFAQ from '../components/TestimonialsFAQ.jsx';
import BookingPage from '../pages/BookingPage.jsx';
import ChooseTruckPage from '../pages/ChooseTruckPage.jsx';
import CustomerInfoPage from '../pages/CustomerInfoPage.jsx';
import OrderDetailsPage from '../pages/OrderDetailsPage.jsx';

const AppRoutes = () => {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <>
            <HeroNew />
            <FleetShowcase />
            <RoutesSection />
            <PriceComparison />
            <AIPriceAnalysis />
            <Features />
            <TestimonialsFAQ />
          </>
        }
      />
      <Route path="/booking" element={<BookingPage />} />
      <Route path="/choose-truck" element={<ChooseTruckPage />} />
      <Route path="/customer-info" element={<CustomerInfoPage />} />
      <Route path="/order-details" element={<OrderDetailsPage />} />
    </Routes>
  );
};

export default AppRoutes;

