// project_yummies_yellow_black.jsx
// Single-file React app (modified colors: yellow & black) using TailwindCSS.
// Replaced white/red theme with yellow/black and swapped top-left icon to cookie.png
// To run:
// 1. Place this file in your React project's src/ (replace existing App.jsx if desired).
// 2. Put cookie.png next to this file (import path './cookie.png').
// 3. Ensure TailwindCSS is configured. Start dev server.

import React, { useState, useEffect, useRef } from "react";
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
// icon removed
const cookieIcon = "";

export default function App() {
  const [globalLoading, setGlobalLoading] = useState(false);

  useEffect(() => {
    const handler = (e) => {
      const btn = e.target.closest('button');
      if (btn) {
        setGlobalLoading(true);
        setTimeout(() => {
          setGlobalLoading(false);
        }, 700);
      }
    };
    document.addEventListener('click', handler);
    return () => document.removeEventListener('click', handler);
  }, []);

  return (
    <>
      {globalLoading && <LoadingOverlay text="Loading..." />}
      <Router>
        <div className="min-h-screen bg-black text-yellow-100">
          <Header />
          <main className="max-w-5xl mx-auto p-6">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/delivery" element={<Delivery />} />
              <Route path="/confirmation" element={<Confirmation />} />
              <Route path="/tracking" element={<Tracking />} />
              <Route path="/pay/paypal" element={<PayPalScreen />} />
              <Route path="/pay/cashapp" element={<CashAppScreen />} />
              <Route path="/pay/zelle" element={<ZelleScreen />} />
            </Routes>
          </main>
        </div>
      </Router>
    </>
  );
}

function Header() {
  const [showAdmin, setShowAdmin] = useState(false);
  return (
    <header className="flex items-center justify-between py-4 border-b border-yellow-900 bg-black/90 shadow-sm relative">
      <div className="flex items-center gap-3 px-6">
        <div className="w-12 h-12 rounded-full bg-yellow-700 shadow-md"></div>
        <div className="font-semibold text-lg text-yellow-300">YUMMIES</div>
      </div>

      {/* center settings button */}
      <div className="absolute left-1/2 transform -translate-x-1/2">
        <button onClick={()=>setShowAdmin(true)} className="px-3 py-2 rounded-md bg-yellow-800/20 text-yellow-200 border border-yellow-800">Settings</button>
      </div>

      <nav className="px-6">
        <Link to="/" className="px-4 py-2 rounded-md text-sm bg-yellow-500 text-black font-medium shadow">PLACE ORDER</Link>
      </nav>

      {showAdmin && <AdminModal onClose={()=>setShowAdmin(false)} />}
    </header>
  );
} 

function Home() {
  const [groupLink, setGroupLink] = useState("");
  const [message, setMessage] = useState(null);
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    setMessage(null);

    try {
      const url = new URL(groupLink);
      const subtotalParam = url.searchParams.get("subtotal");
      if (subtotalParam) {
        const subtotal = parseFloat(subtotalParam);
        if (Number.isNaN(subtotal)) {
          setMessage({ type: "error", text: "Could not parse subtotal from link." });
          return;
        }
        if (subtotal >= 20 && subtotal <= 23) {
          navigate("/delivery", { state: { subtotal } });
        } else {
          setMessage({ type: "error", text: `Subtotal $${subtotal.toFixed(2)} is not between $20 and $23.` });
        }
        return;
      }
    } catch (err) {
      // not a full valid URL — fall through to manual flow
    }

    setMessage({ type: "manual", text: "Couldn't auto-parse subtotal. Click 'Demo Check' to enter a subtotal for this educational demo." });
  }

  return (
    <div className="grid grid-cols-12 gap-6">
      <div className="col-span-12 lg:col-span-8">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="bg-yellow-900/10 rounded-xl p-8 shadow-md backdrop-blur-sm">
          <h1 className="text-3xl font-bold text-center mb-2 text-yellow-300">Save 70% on Uber Eats</h1>
          <p className="text-center text-sm text-yellow-200/80 mb-6">Enter your Uber Eats group order link below to place your order.</p>

          <div className="p-4 border rounded-lg bg-yellow-600/10 text-yellow-300 mb-4">Order system is temporarily disabled.</div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <label className="block text-sm font-medium text-yellow-200">Uber Eats Group Link</label>
            <div className="flex gap-2">
              <input value={groupLink} onChange={(e) => setGroupLink(e.target.value)} placeholder="Paste group link or demo URL (e.g. https://demo/?subtotal=21.5)" className="flex-1 border rounded-md p-3 bg-black/60 text-yellow-100 border-yellow-800" />
              <button type="submit" className="bg-yellow-500 text-black px-4 rounded-md font-medium">Check Link</button>
            </div>

            {message?.type === 'error' && <div className="text-sm text-yellow-300">{message.text}</div>}
            {message?.type === 'manual' && (
              <ManualSubtotal onAccept={(subtotal) => navigate('/delivery', { state: { subtotal } })} message={message.text} />
            )}

            <div className="mt-4 p-4 border rounded-md bg-black/60">
              <strong className="text-yellow-200">Available Countries</strong>
              <div className="mt-2 p-3 bg-black/50 rounded-md flex items-center justify-between">
                <div>
                  <div className="font-medium text-yellow-100">USA</div>
                  <div className="text-xs text-yellow-200/80">Min: $20 • Max: $23</div>
                </div>
                <div className="text-xs bg-yellow-700 text-black px-3 py-1 rounded-full">70% off</div>
              </div>
            </div>
          </form>
        </motion.div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-6 bg-yellow-900/5 rounded-xl p-6 shadow-md">
          <h3 className="font-semibold text-yellow-200">How to Get Your Uber Eats Order Link</h3>
          <ol className="list-decimal pl-5 mt-3 text-sm text-yellow-200/80">
            <li>Open Uber Eats and add items to your cart.</li>
            <li>Select "Group Order" at checkout.</li>
            <li>Copy the order link provided and paste here (for demo: append <code className="bg-black/50 px-1 rounded text-yellow-200">?subtotal=21</code> to the URL).</li>
          </ol>
        </motion.div>
      </div>

      <div className="col-span-12 lg:col-span-4">
        <OrderPreview subtotal={21.0} />
      </div>
    </div>
  );
}

function ManualSubtotal({ onAccept, message }) {
  const [value, setValue] = useState(21);

  function accept() {
    const n = parseFloat(value);
    if (Number.isNaN(n)) return;
    if (n < 0) return;
    onAccept(n);
  }

  return (
    <div className="mt-3 p-3 border rounded-md bg-yellow-50/10">
      <div className="text-sm text-yellow-200 mb-2">{message}</div>
      <div className="flex gap-2">
        <input type="number" step="0.01" value={value} onChange={(e) => setValue(e.target.value)} className="flex-1 p-2 border rounded-md bg-black/60 text-yellow-100 border-yellow-800" />
        <button onClick={accept} className="bg-yellow-500 text-black px-4 rounded-md font-medium">Demo Check</button>
      </div>
      <div className="text-xs text-yellow-200/70 mt-2">Enter an order subtotal for the educational demo. Only values between <strong>$20.00</strong> and <strong>$23.00</strong> will be accepted on the next page.</div>
    </div>
  );
}

function Delivery() {
  const navigate = useNavigate();
  const state = (window.history.state && window.history.state.usr) || {};
  const subtotal = state && state.subtotal ? state.subtotal : 21.0;

  if (!(subtotal >= 20 && subtotal <= 23)) {
    setTimeout(() => navigate('/'), 0);
    return (
      <div className="bg-yellow-900/5 p-8 rounded shadow">
        <div className="text-yellow-400">Invalid subtotal detected. Redirecting back to input.</div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-12 gap-6">
      <div className="col-span-12 lg:col-span-8">
        <div className="bg-black/70 rounded-xl p-8 shadow-md">
          <div className="flex items-center gap-4 mb-6">
            <button onClick={() => navigate(-1)} className="p-2 bg-yellow-900/20 rounded-full">◀</button>
            <h2 className="text-2xl font-bold text-yellow-200">Delivery Details</h2>
            <div className="ml-auto text-sm text-yellow-200/80 px-3 py-1 bg-yellow-900/10 rounded">Step 2 of 3</div>
          </div>

          <label className="block text-sm font-medium text-yellow-200">Delivery Address</label>
          <input className="w-full border rounded-md p-3 mb-4 bg-black/60 text-yellow-100 border-yellow-800" defaultValue="26164 Explorer Rd, Punta Gorda, FL" />

          <label className="block text-sm font-medium text-yellow-200">Apartment (Optional)</label>
          <input className="w-full border rounded-md p-3 mb-4 bg-black/60 text-yellow-100 border-yellow-800" placeholder="Apt #" />

          <label className="block text-sm font-medium text-yellow-200">Phone Number *</label>
          <input className="w-full border rounded-md p-3 mb-4 bg-black/60 text-yellow-100 border-yellow-800" placeholder="(555) 123-4567" />

          <div className="text-sm text-yellow-200 mb-4">
            <input type="checkbox" />{' '}
            I agree to receive automated text messages from Yummies regarding my order status and delivery notifications only.
          </div>

          <label className="block text-sm font-medium text-yellow-200">Delivery Instructions (Optional)</label>
          <textarea className="w-full border rounded-md p-3 mb-4 bg-black/60 text-yellow-100 border-yellow-800" rows={3} placeholder="Any special instructions for delivery?"></textarea>

          <button onClick={() => navigate('/confirmation')} className="w-full bg-yellow-500 text-black p-3 rounded-md font-medium">Continue to Payment →</button>
        </div>
      </div>

      <div className="col-span-12 lg:col-span-4">
        <OrderSummary subtotal={subtotal} />
      </div>
    </div>
  );
}

function Confirmation() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  function openPayment(method) {
    setLoading(true);
    setTimeout(()=>{
      const path = `/pay/${method}`;
      const w = window.open(path, '_blank');
      try{ if(w){ w.location.href = path; }}catch(e){}
      // simulate navigating away / refresh
      setTimeout(()=>{
        window.location.reload();
      }, 400);
    }, 1500);
  }

  return (
    <div className="relative">
      {loading && <LoadingOverlay text="Opening payment..." />}
      <div className="bg-black/70 p-8 rounded-xl shadow-md text-yellow-200">
        <h2 className="text-3xl font-bold mb-6 text-yellow-300 text-center">Complete Your Payment</h2>
        <div className="p-6 rounded-xl bg-black/50 border border-yellow-800 mb-6">
          <h3 className="font-semibold mb-3 text-yellow-200">Order Summary</h3>
          <div className="space-y-2 text-sm text-yellow-200/80">
            <div className="flex justify-between"><span>Subtotal</span><span>$20.59</span></div>
            <div className="flex justify-between text-yellow-400"><span>Promotion</span><span>- $20.00</span></div>
            <div className="flex justify-between"><span>Server Fee</span><span>$8.00</span></div>
            <div className="flex justify-between"><span>Taxes & Other Fees</span><span>$4.91</span></div>
            <hr className="border-yellow-800/40 my-2" />
            <div className="flex justify-between font-bold text-yellow-200 text-lg"><span>Total</span><span>$13.50</span></div>
          </div>
        </div>

        <h3 className="text-yellow-200 font-semibold mb-3">Select Payment Method</h3>
        <div className="grid grid-cols-2 gap-4 mb-8">
          {[
            { id: 'paypal', label: 'PayPal' },
            { id: 'cashapp', label: 'Cash App' },
            { id: 'zelle', label: 'Zelle' },
            { id: 'chime', label: 'Chime' },
            { id: 'crypto', label: 'Crypto' }
          ].map((p,i)=> (
            <button key={i} onClick={()=>openPayment(p.id)} className="p-4 rounded-xl border border-yellow-800 bg-black/60 text-center cursor-pointer hover:bg-yellow-900/20">
              <div className="font-medium text-yellow-200">{p.label}</div>
            </button>
          ))}
        </div>

        <button onClick={()=>{setLoading(true); setTimeout(()=>navigate('/tracking'), 1200);}} className="w-full bg-yellow-500 text-black p-3 rounded-md font-semibold">Continue to Payment</button>
      </div>
    </div>
  );
} 

function Tracking() {
  const totalDurations = [0, 300, 420, 180]; // seconds: 0 (instant), 5min, 7min, 3min -> ~15min total
  const steps = ["Payment Confirmed", "Preparing Order", "Driver on the Way", "Delivered"];
  const [currentStep, setCurrentStep] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const [showConfetti, setShowConfetti] = useState(false);
  const intervalRef = useRef(null);

  const totalTime = totalDurations.reduce((a, b) => a + b, 0);

  // start the timeline
  useEffect(() => {
    // immediately advance past step 0 after short delay
    if (currentStep === 0) {
      const t = setTimeout(() => setCurrentStep(1), 800);
      return () => clearTimeout(t);
    }
  }, [currentStep]);

  useEffect(() => {
    // Clear any existing interval
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }

    const duration = totalDurations[currentStep] || 0;
    if (duration <= 0) return;

    intervalRef.current = setInterval(() => {
      setElapsed((prev) => {
        const next = prev + 1;
        if (next >= duration) {
          // advance
          clearInterval(intervalRef.current);
          intervalRef.current = null;
          setElapsed(0);
          setCurrentStep((s) => Math.min(s + 1, steps.length - 1));
        }
        return next;
      });
    }, 1000);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [currentStep]);

  useEffect(() => {
    if (currentStep === steps.length - 1) {
      // Delivered: trigger confetti
      setShowConfetti(true);
      // optionally stop confetti after some time
      const t = setTimeout(() => setShowConfetti(false), 20_000);
      return () => clearTimeout(t);
    }
  }, [currentStep]);

  // compute progress percent
  const completed = totalDurations.slice(0, currentStep).reduce((a, b) => a + b, 0) + elapsed;
  const percent = Math.min(100, Math.round((completed / totalTime) * 100));

  return (
    <div className="bg-black/70 p-8 rounded-xl shadow-md text-yellow-200 relative overflow-hidden">
      {/* Confetti layer */}
      {showConfetti && <Confetti count={40} />}

      <h2 className="text-3xl font-bold text-yellow-300 text-center mb-2">Order Tracking</h2>
      <p className="text-center text-yellow-200/80 mb-6">Order #{Math.random().toString(36).slice(2, 10).toUpperCase()}</p>

      <div className="p-4 rounded-xl bg-black/50 border border-yellow-800 mb-6">
        <div className="flex items-center justify-between mb-3">
          <div className="text-sm text-yellow-200">Progress</div>
          <div className="text-sm text-yellow-200/80">{percent}%</div>
        </div>
        <div className="w-full bg-yellow-900/20 h-3 rounded-full overflow-hidden">
          <motion.div className="h-3 rounded-full bg-yellow-500" initial={{ width: 0 }} animate={{ width: `${percent}%` }} transition={{ ease: "linear", duration: 0.6 }} />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        {steps.map((s, i) => (
          <motion.div key={s} layout className={`p-4 rounded-xl border ${i <= currentStep ? 'border-yellow-500 bg-yellow-900/10' : 'border-yellow-800 bg-black/60'}`}>
            <div className={`text-sm font-semibold ${i === currentStep ? 'text-yellow-300' : 'text-yellow-200'}`}>{s}</div>
            <div className="text-xs text-yellow-200/70 mt-2">
              {i < currentStep && 'Completed'}
              {i === currentStep && (totalDurations[i] > 0 ? `${Math.floor((totalDurations[i] - elapsed) / 60)}m ${((totalDurations[i] - elapsed) % 60)}s left` : 'Pending')}
              {i > currentStep && (totalDurations[i] > 0 ? `${Math.floor(totalDurations[i] / 60)}m` : '')}
            </div>
          </motion.div>
        ))}
      </div>

      <div className="bg-black/60 p-4 rounded-md border border-yellow-800">
        <div className="text-yellow-200 font-medium mb-2">Live Updates</div>
        <ol className="list-decimal pl-5 text-sm text-yellow-200/80 space-y-2">
          {steps.slice(0, currentStep + 1).map((s, idx) => (
            <li key={idx} className={idx === currentStep ? 'text-yellow-300' : ''}>{s} {idx < currentStep ? '— Completed' : idx === currentStep ? '— In progress' : ''}</li>
          ))}
        </ol>
      </div>

      <div className="mt-6 text-center">
        <Link to="/" className="inline-block px-4 py-2 rounded-md text-sm bg-yellow-500 text-black font-medium">Return Home</Link>
      </div>
    </div>
  );
}

function Confetti({ count = 30 }) {
  // simple confetti using framer-motion; random positions and rotations
  const pieces = Array.from({ length: count }).map((_, i) => ({
    id: i,
    left: Math.random() * 100,
    size: 6 + Math.random() * 12,
    delay: Math.random() * 0.6,
    rotate: Math.random() * 360,
    xDrift: (Math.random() - 0.5) * 200,
    color: ['#FFD54F', '#FFF176', '#FBC02D', '#FFD700'][Math.floor(Math.random() * 4)]
  }));

  return (
    <div className="pointer-events-none absolute inset-0 z-30">
      {pieces.map(p => (
        <motion.div key={p.id} initial={{ y: -50, opacity: 0, x: `${p.left}%`, rotate: 0 }} animate={{ y: 800, opacity: 1, x: `calc(${p.left}% + ${p.xDrift}px)`, rotate: p.rotate }} transition={{ delay: p.delay, duration: 3 + Math.random() * 2, ease: 'easeIn' }} style={{ position: 'absolute', left: `${p.left}%`, width: p.size, height: p.size, borderRadius: 2, background: p.color }} />
      ))}
    </div>
  );
}

function PayPalScreen() {
  return (
    <div className="min-h-screen p-8 bg-black text-yellow-100">
      <div className="max-w-3xl mx-auto bg-yellow-900/10 rounded-xl p-6">
        <h2 className="text-2xl font-bold text-yellow-300 mb-4">Send Payment via PayPal</h2>
        <div className="bg-yellow-700/10 p-4 rounded mb-4">
          <div className="text-sm text-yellow-200">Send to:</div>
          <div className="font-semibold text-xl">braeden3323@gmail.com</div>
          <div className="mt-3 text-sm">Amount: <span className="font-bold">$13.50</span></div>
        </div>
        <div className="bg-black/60 p-4 rounded border border-yellow-800 mb-4">
          <div className="text-yellow-200 font-bold">PAYPAL USERS - IMPORTANT</div>
          <div className="text-sm text-yellow-200/80 mt-2">MUST send as "Friends &amp; Family". Payments sent as "Goods &amp; Services" will be rejected.</div>
        </div>
        <div className="text-sm text-yellow-200/80 mb-4">Follow the steps in your PayPal app. When done, click "Verify Payment" (simulated).</div>
        <div className="flex gap-2">
          <button onClick={()=>{window.location.reload();}} className="px-4 py-2 bg-yellow-500 text-black rounded">Verify Payment</button>
          <button onClick={()=>{window.close();}} className="px-4 py-2 bg-black border border-yellow-800 text-yellow-200 rounded">Close Tab</button>
        </div>
      </div>
    </div>
  );
}

function CashAppScreen() {
  return (
    <div className="min-h-screen p-8 bg-black text-yellow-100">
      <div className="max-w-3xl mx-auto bg-yellow-900/10 rounded-xl p-6">
        <h2 className="text-2xl font-bold text-yellow-300 mb-4">Send Payment via Cash App</h2>
        <div className="bg-black/60 p-4 rounded border border-yellow-800 mb-4">
          <div className="text-yellow-200 font-semibold">Amount: $13.50</div>
          <div className="text-sm text-yellow-200/80 mt-2">NOTE: Cash App may charge a $2 fee.</div>
        </div>
        <div className="flex gap-2">
          <button onClick={()=>{window.location.reload();}} className="px-4 py-2 bg-yellow-500 text-black rounded">Verify Payment</button>
          <button onClick={()=>{window.close();}} className="px-4 py-2 bg-black border border-yellow-800 text-yellow-200 rounded">Close Tab</button>
        </div>
      </div>
    </div>
  );
}

function ZelleScreen() {
  return (
    <div className="min-h-screen p-8 bg-black text-yellow-100">
      <div className="max-w-3xl mx-auto bg-yellow-900/10 rounded-xl p-6">
        <h2 className="text-2xl font-bold text-yellow-300 mb-4">Send Payment via Zelle</h2>
        <div className="bg-black/60 p-4 rounded border border-yellow-800 mb-4">
          <div className="text-yellow-200 font-semibold">Amount: $13.50</div>
          <div className="text-sm text-yellow-200/80 mt-2">Use your bank's Zelle to send the payment. Then click Verify.</div>
        </div>
        <div className="flex gap-2">
          <button onClick={()=>{window.location.reload();}} className="px-4 py-2 bg-yellow-500 text-black rounded">Verify Payment</button>
          <button onClick={()=>{window.close();}} className="px-4 py-2 bg-black border border-yellow-800 text-yellow-200 rounded">Close Tab</button>
        </div>
      </div>
    </div>
  );
}

function LoadingOverlay({ text = "Loading..." }) {
  return (
    <div className="absolute inset-0 bg-black/70 z-40 flex flex-col items-center justify-center">
      <div className="mb-3 text-yellow-200 text-lg font-medium">{text}</div>
      {/* Spinning Circle */}
      <div className="w-12 h-12 border-4 border-yellow-500 border-t-transparent rounded-full animate-spin"></div>
    </div>
  );
}

function AdminModal({ onClose }) {
  const [code, setCode] = useState("");
  const [authorized, setAuthorized] = useState(false);
  const [email, setEmail] = useState("");
  const [balance, setBalance] = useState("");

  function attempt() {
    if (code === "568156") setAuthorized(true);
  }

  function complete() {
    // store in localStorage as fake DB
    if (!email) return;
    const users = JSON.parse(localStorage.getItem('yummies_users') || '{}');
    users[email] = { balance: parseFloat(balance) || 0 };
    localStorage.setItem('yummies_users', JSON.stringify(users));
    alert('Balance updated for ' + email);
    onClose();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
      <div className="bg-black/80 p-6 rounded shadow-md w-96 text-yellow-200">
        {!authorized ? (
          <div>
            <h3 className="font-semibold mb-3">Enter Admin Code</h3>
            <input value={code} onChange={(e)=>setCode(e.target.value)} className="w-full p-2 rounded bg-black/60 border border-yellow-800 mb-3" />
            <div className="flex justify-end gap-2">
              <button onClick={onClose} className="px-3 py-1 rounded border border-yellow-800">Cancel</button>
              <button onClick={attempt} className="px-3 py-1 bg-yellow-500 text-black rounded">Unlock</button>
            </div>
          </div>
        ) : (
          <div>
            <h3 className="font-semibold mb-3">Admin Panel</h3>
            <label className="text-sm">User Email</label>
            <input value={email} onChange={(e)=>setEmail(e.target.value)} className="w-full p-2 rounded bg-black/60 border border-yellow-800 mb-2" />
            <label className="text-sm">Set Balance</label>
            <input value={balance} onChange={(e)=>setBalance(e.target.value)} className="w-full p-2 rounded bg-black/60 border border-yellow-800 mb-4" />
            <div className="flex justify-end gap-2">
              <button onClick={onClose} className="px-3 py-1 rounded border border-yellow-800">Close</button>
              <button onClick={complete} className="px-3 py-1 bg-yellow-500 text-black rounded">Complete</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}


function OrderPreview({ subtotal = 21.0 }) {
  return (
    <div className="bg-black/70 p-6 rounded-xl shadow-md">
      <h3 className="font-semibold mb-3 text-yellow-200">Order Preview</h3>
      <div className="space-y-3 text-yellow-200/90">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded bg-yellow-900/20" />
          <div className="flex-1">
            <div className="font-medium">Spicy Chicken Sandwich Combo</div>
            <div className="text-sm text-yellow-200/70">Qty: 1</div>
          </div>
          <div className="font-medium">$12.48</div>
        </div>

        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded bg-yellow-900/20" />
          <div className="flex-1">
            <div className="font-medium">Ghost Pepper Sandwich</div>
            <div className="text-sm text-yellow-200/70">Qty: 1</div>
          </div>
          <div className="font-medium">$8.11</div>
        </div>

        <hr className="border-yellow-800/30" />
        <div className="flex justify-between text-sm text-yellow-200/80">
          <div>Subtotal</div>
          <div>${subtotal.toFixed(2)}</div>
        </div>
        <div className="flex justify-between text-sm text-yellow-400">
          <div>Promotion</div>
          <div>- $20.00</div>
        </div>
        <div className="flex justify-between text-sm text-yellow-200/80">
          <div>Server Fee</div>
          <div>$8.00</div>
        </div>
        <div className="flex justify-between text-sm text-yellow-200/80">
          <div>Taxes and Other Fees</div>
          <div>$4.91</div>
        </div>
        <div className="flex justify-between mt-2 font-bold text-lg text-yellow-200">
          <div>Total</div>
          <div>${(subtotal - 20 + 8 + 4.91).toFixed(2)}</div>
        </div>

        <div className="mt-3 text-sm text-black p-3 bg-yellow-400 rounded">You're saving $20.00 with Yummies!</div>
      </div>
    </div>
  );
}

function OrderSummary({ subtotal = 21.0 }) {
  return (
    <div className="bg-black/70 p-6 rounded-xl shadow-md text-yellow-200">
      <div className="font-semibold mb-3">Order Summary</div>
      <div className="text-sm text-yellow-200/80 mb-4">Popeyes (Demo)</div>
      <div className="space-y-3">
        <div className="flex justify-between text-sm">
          <div>Subtotal</div>
          <div>${subtotal.toFixed(2)}</div>
        </div>
        <div className="flex justify-between text-sm text-yellow-400">
          <div>Promotion</div>
          <div>- $20.00</div>
        </div>
        <div className="flex justify-between text-sm">
          <div>Delivery Fee</div>
          <div>$0.00</div>
        </div>
        <div className="flex justify-between text-sm">
          <div>Server Fee</div>
          <div>$8.00</div>
        </div>
        <div className="flex justify-between text-sm">
          <div>Taxes and Other Fees</div>
          <div>$4.91</div>
        </div>
        <div className="flex justify-between mt-4 font-bold text-lg">
          <div>Total</div>
          <div>${(subtotal - 20 + 8 + 4.91).toFixed(2)}</div>
        </div>

        <div className="mt-4 p-3 bg-yellow-900/10 text-yellow-300 rounded">You're saving $20.00 with Yummies!</div>
      </div>
    </div>
  );
}
