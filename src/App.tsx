import { useState } from 'react';
import { motion } from 'framer-motion';
import axios from 'axios';
import { Loader2, CheckCircle } from 'lucide-react';

function App() {
  const [loading, setLoading] = useState(false);

  const pay = async () => {
    setLoading(true);
    try {
      const res = await axios.post('http://localhost:3000/checkout', {
        amount: 250000,
        email: "customer@yourcompany.com",
        user_id: "f47ac10b-58cc-4372-a567-0e02b2c3d479"
      }, {
        headers: { 'Idempotency-Key': `web_${Date.now()}` }
      });
      window.location.href = res.data.authorization_url;
    } catch (err) {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center p-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white/10 backdrop-blur-2xl rounded-3xl shadow-2xl p-10 max-w-md w-full border border-white/20"
      >
        <div className="text-center">
          <h1 className="text-5xl font-black text-white mb-2">Gold Annual</h1>
          <p className="text-white/70 text-lg mb-8">Lifetime access. One payment.</p>

          <div className="text-8xl font-black text-white mb-2">₦2,500</div>
          <p className="text-white/60 text-xl mb-10">one-time</p>

          <ul className="space-y-4 text-white/90 mb-10">
            {["Unlimited projects", "Priority support", "All future features", "Lifetime updates"].map((item) => (
              <li key={item} className="flex items-center gap-3 text-lg">
                <CheckCircle className="w-7 h-7 text-emerald-400" />
                {item}
              </li>
            ))}
          </ul>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={pay}
            disabled={loading}
            className="w-full bg-gradient-to-r from-blue-600 to-purple-700 text-white font-bold text-2xl py-6 rounded-2xl shadow-xl mb-6"
          >
            {loading ? (
              <span className="flex items-center justify-center gap-3">
                <Loader2 className="animate-spin w-7 h-7" />
                Redirecting...
              </span>
            ) : (
              "Pay with Paystack →"
            )}
          </motion.button>

          <div className="text-center">
            <p className="text-white/50 text-sm mb-2">
              Secured by Paystack • Test card: 408 408 408 408 408 1
            </p>
            <p className="text-white text-1x1 font-bold tracking-wide">
              © 2025 Ceejay • All rights reserved
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default App;