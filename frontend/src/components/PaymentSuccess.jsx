import React, { useEffect, useState } from 'react';
import { useSearchParams, useNavigate, Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight } from 'lucide-react';

export default function PaymentSuccess() {
  const [searchParams] = useSearchParams();
  const sessionId = searchParams.get('session_id');
  const [status, setStatus] = useState('loading');
  const [details, setDetails] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!sessionId) {
      setStatus('error');
      return;
    }

    const verifyPayment = async () => {
      try {
        const response = await fetch(`http://localhost:8000/payment/confirm?session_id=${sessionId}`);
        if (!response.ok) throw new Error("Payment verification failed");
        
        const data = await response.json();
        setDetails(data);
        setStatus('success');
      } catch (err) {
        console.error("Verification error:", err);
        setStatus('error');
      }
    };

    verifyPayment();
  }, [sessionId]);

  return (
    <div className="min-h-screen bg-dark flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md bg-dark-card border border-dark-border shadow-2xl rounded-2xl p-8 text-center animate-in fade-in zoom-in duration-500">
        
        {status === 'loading' && (
          <div className="flex flex-col items-center">
            <span className="w-12 h-12 border-4 border-brand-500/30 border-t-brand-500 rounded-full animate-spin mb-4" />
            <h2 className="text-xl font-bold text-white mb-2">Verifying Payment...</h2>
            <p className="text-gray-400">Please wait while we confirm your booking.</p>
          </div>
        )}

        {status === 'success' && (
          <div className="flex flex-col items-center">
            <div className="w-20 h-20 bg-brand-500/20 rounded-full flex items-center justify-center mb-6">
              <CheckCircle2 className="w-12 h-12 text-brand-400" />
            </div>
            <h2 className="text-2xl font-bold text-white mb-2">Payment Successful!</h2>
            <p className="text-gray-400 mb-6">Thank you for your purchase.</p>

            {details && (
              <div className="w-full bg-dark rounded-xl p-4 text-left border border-dark-border mb-6">
                <div className="flex justify-between mb-2">
                  <span className="text-gray-400 text-sm">Amount Paid:</span>
                  <span className="text-white font-semibold">₹{details.amount}</span>
                </div>
                <div className="flex justify-between mb-2">
                  <span className="text-gray-400 text-sm">Course:</span>
                  <span className="text-white font-semibold">{details.course_name}</span>
                </div>
                {details.transaction_id && (
                  <div className="flex justify-between">
                    <span className="text-gray-400 text-sm">Transaction ID:</span>
                    <span className="text-white font-semibold text-sm">{details.transaction_id}</span>
                  </div>
                )}
              </div>
            )}

            <Link to="/" className="btn-primary w-full flex items-center justify-center gap-2 mt-4 inline-flex">
              Return to Home <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        )}

        {status === 'error' && (
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 bg-red-500/20 rounded-full flex items-center justify-center mb-4">
              <span className="text-3xl">❌</span>
            </div>
            <h2 className="text-xl font-bold text-white mb-2">Payment Verification Failed</h2>
            <p className="text-gray-400 mb-6">We couldn't verify this payment. Support code: {sessionId}</p>
            <Link to="/" className="btn-primary">Return to Home</Link>
          </div>
        )}

      </div>
    </div>
  );
}
