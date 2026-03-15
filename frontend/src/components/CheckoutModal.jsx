import React, { useState } from 'react';
import { CreditCard, Smartphone, CheckCircle2, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function CheckoutModal({ isOpen, onClose, plan }) {
  const [loading, setLoading] = useState(false);

  const handlePayment = async () => {
    setLoading(true);

    try {
      // 1. Create Booking
      const payload = {
        student: {
          full_name: "Frontend User",
          email: "user@example.com",
          phone: "0000000000",
          education: "Not specified",
          interests: "None"
        },
        course_name: plan?.name || 'Pro Plan'
      };

      const bookingResponse = await fetch('http://localhost:8000/booking/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (!bookingResponse.ok) throw new Error("Failed to create booking");
      const bookingData = await bookingResponse.json();

      // 2. Create Stripe Session
      const sessionResponse = await fetch(`http://localhost:8000/payment/create-session/${bookingData.booking_id}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      });

      if (!sessionResponse.ok) throw new Error("Failed to create Stripe session");
      const sessionData = await sessionResponse.json();

      // 3. Redirect to Stripe
      window.location.href = sessionData.checkout_url;

    } catch (err) {
      console.error(err);
      setLoading(false);
      alert("Connection to backend failed. Make sure server is running.");
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-dark/80 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="w-full max-w-md bg-dark-card border border-dark-border shadow-2xl rounded-2xl overflow-hidden relative"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-dark-border">
              <h2 className="text-xl font-bold text-white">Subscribe to {plan?.name || 'Pro Plan'}</h2>
              <button 
                onClick={onClose}
                className="text-gray-400 hover:text-white transition-colors"
                disabled={loading}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content */}
            <div className="p-6">
              <div className="mb-6">
                <div className="text-sm text-gray-400 mb-1">Total Amount</div>
                <div className="text-3xl font-bold text-white">${plan?.price || '49'} <span className="text-lg text-gray-500 font-normal">/{plan?.period || 'month'}</span></div>
              </div>

              <div className="space-y-6">
                <p className="text-gray-400 text-sm mb-4">You will be redirected to Stripe to securely complete your payment.</p>

                <button 
                  onClick={handlePayment} 
                  disabled={loading}
                  className="w-full btn-primary py-3 flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>
                      <CreditCard className="w-5 h-5" /> Proceed to Checkout
                    </>
                  )}
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
