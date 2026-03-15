import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Process from './components/Process';
import Courses from './components/Courses';
import Statistics from './components/Statistics';
import Pricing from './components/Pricing';
import Testimonials from './components/Testimonials';
import Blog from './components/Blog';
import Cta from './components/Cta';
import Footer from './components/Footer';
import ChatbotWidget from './components/ChatbotWidget';
import PaymentSuccess from './components/PaymentSuccess';
import PaymentCancel from './components/PaymentCancel';

function MainLayout() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Features />
        <Process />
        <Courses />
        <Statistics />
        <Pricing />
        <Testimonials />
        <Blog />
        <Cta />
      </main>
      <Footer />
      <ChatbotWidget />
    </>
  );
}

function App() {
  return (
    <div className="font-sans antialiased text-gray-100 bg-dark selection:bg-brand-500/30 selection:text-brand-200">
      <Router>
        <Routes>
          <Route path="/" element={<MainLayout />} />
          <Route path="/payment-success" element={<PaymentSuccess />} />
          <Route path="/payment-cancel" element={<PaymentCancel />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
