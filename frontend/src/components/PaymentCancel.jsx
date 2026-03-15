import React from 'react';
import { Link } from 'react-router-dom';
import { XCircle, ArrowRight } from 'lucide-react';

export default function PaymentCancel() {
  return (
    <div className="min-h-screen bg-dark flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md bg-dark-card border border-dark-border shadow-2xl rounded-2xl p-8 text-center animate-in fade-in zoom-in duration-500">
        <div className="w-20 h-20 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
          <XCircle className="w-12 h-12 text-red-500" />
        </div>
        
        <h2 className="text-2xl font-bold text-white mb-2">Payment Cancelled</h2>
        <p className="text-gray-400 mb-8">Your payment process was interrupted. No charges were made.</p>

        <Link to="/" className="btn-primary w-full flex items-center justify-center gap-2 inline-flex">
          Return to Home <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
