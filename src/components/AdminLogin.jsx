import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, EyeOff, Shield, X, AlertCircle, Lock } from 'lucide-react';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../firebase';

export default function AdminLogin({ onSuccess, onClose }) {
  const [email,    setEmail]    = useState('');
  const [password, setPassword] = useState('');
  const [showPwd,  setShowPwd]  = useState(false);
  const [error,    setError]    = useState('');
  const [loading,  setLoading]  = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [locked,   setLocked]   = useState(false);
  const [lockTimer, setLockTimer] = useState(0);
  const inputRef = useRef(null);

  useEffect(() => { inputRef.current?.focus(); }, []);

  // Countdown timer when access is locked after too many failed attempts
  useEffect(() => {
    if (!locked) return;
    const id = setInterval(() => {
      setLockTimer((t) => {
        if (t <= 1) { setLocked(false); setAttempts(0); clearInterval(id); return 0; }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [locked]);

  // Translate Firebase Auth error codes into user-friendly messages
  const getFirebaseErrorMessage = (code) => {
    switch (code) {
      case 'auth/invalid-credential':
      case 'auth/wrong-password':
      case 'auth/user-not-found':
        return 'Invalid credentials. Please check your email and password.';
      case 'auth/invalid-email':
        return 'Please enter a valid email address.';
      case 'auth/too-many-requests':
        return 'Too many failed attempts. Firebase has temporarily blocked this account. Try again later.';
      case 'auth/network-request-failed':
        return 'Network error. Please check your internet connection.';
      default:
        return 'Authentication failed. Please try again.';
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (locked) return;
    setError('');
    setLoading(true);

    try {
      // Firebase verifies credentials server-side — no local comparison
      const credential = await signInWithEmailAndPassword(auth, email.trim(), password);
      // Wait for Firestore admin authorization verification before closing modal or opening AdminPanel
      const verification = await onSuccess?.(credential.user);
      setLoading(false);

      if (verification?.authorized === false) {
        setError(verification.error || 'Access denied. This account is not authorized.');
      }
    } catch (err) {
      setLoading(false);
      const next = attempts + 1;
      setAttempts(next);

      if (next >= 3) {
        setLocked(true);
        setLockTimer(30);
        setError('Too many failed attempts. Access locked for 30 seconds.');
      } else {
        const msg = getFirebaseErrorMessage(err.code);
        setError(`${msg} ${3 - next} attempt${3 - next !== 1 ? 's' : ''} remaining.`);
      }
    }
  };

  return (
    <div
      className="fixed inset-0 h-[100dvh] z-[9999] flex items-center justify-center p-4 overflow-y-auto"
      style={{ background: 'rgba(7,26,61,0.88)', backdropFilter: 'blur(10px)' }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.94, y: 20 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden max-h-[calc(100dvh-2rem)] flex flex-col my-auto"
      >
        {/* Header — unchanged */}
        <div className="bg-[#071A3D] px-5 sm:px-7 py-5 sm:py-6 flex items-center justify-between flex-shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-[#C49A6C]/20 border border-[#C49A6C]/30 flex items-center justify-center flex-shrink-0">
              <Shield size={20} className="text-[#C49A6C]" />
            </div>
            <div className="min-w-0">
              <p className="text-[10px] font-black tracking-[0.22em] sm:tracking-[0.25em] text-[#C49A6C] uppercase leading-none">Restricted Access</p>
              <h2 className="text-white font-bold text-base tracking-wide truncate mt-1">Admin Portal</h2>
            </div>
          </div>
          <button type="button" onClick={onClose} aria-label="Close" className="w-10 h-10 -mr-1.5 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors flex-shrink-0">
            <X size={16} className="text-white" />
          </button>
        </div>

        {/* ── LOGIN VIEW ── */}
        <div className="overflow-y-auto">
        <form
          onSubmit={handleSubmit}
          autoComplete="off"
          className="px-5 sm:px-7 py-6 sm:py-7 space-y-5"
        >
              {/* Lock notice */}
              {locked && (
                <div className="flex items-center gap-3 bg-red-50 border border-red-200 rounded-xl px-4 py-3">
                  <Lock size={16} className="text-red-500 flex-shrink-0" />
                  <p className="text-xs text-red-700 font-medium">
                    Access locked. Try again in <span className="font-black">{lockTimer}s</span>.
                  </p>
                </div>
              )}

              {/* Error */}
              <AnimatePresence>
                {error && !locked && (
                  <motion.div
                    initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                    className="flex items-center gap-2 bg-red-50 border border-red-200 rounded-xl px-4 py-3"
                  >
                    <AlertCircle size={15} className="text-red-500 flex-shrink-0" />
                    <p className="text-xs text-red-700">{error}</p>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Email — replaces username field */}
              <div>
                <label className="block text-xs font-bold text-[#071A3D] tracking-wide uppercase mb-1.5">Admin Email</label>
                <input
                  ref={inputRef}
                  type="email"
                  value={email}
                  onChange={(e) => { setEmail(e.target.value); setError(''); }}
                  autoComplete="off"
                  disabled={locked || loading}
                  placeholder="Enter admin email"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-[#071A3D] text-base sm:text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#071A3D]/20 focus:border-[#071A3D] transition-all disabled:opacity-50"
                />
              </div>

              {/* Password — identical styling */}
              <div>
                <label className="block text-xs font-bold text-[#071A3D] tracking-wide uppercase mb-1.5">Password</label>
                <div className="relative">
                  <input
                    type={showPwd ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => { setPassword(e.target.value); setError(''); }}
                    autoComplete="new-password"
                    disabled={locked || loading}
                    placeholder="Enter password"
                    className="w-full px-4 py-3 pr-12 rounded-xl border border-slate-200 bg-slate-50 text-[#071A3D] text-base sm:text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#071A3D]/20 focus:border-[#071A3D] transition-all disabled:opacity-50"
                  />
                  <button
                    type="button"
                    aria-label={showPwd ? 'Hide password' : 'Show password'}
                    onClick={() => setShowPwd(!showPwd)}
                    className="absolute right-1.5 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center rounded-lg text-slate-400 hover:text-[#071A3D] transition-colors"
                  >
                    {showPwd ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={locked || loading || !email || !password}
                className="w-full py-3.5 rounded-xl bg-[#071A3D] text-white font-bold text-sm tracking-wide hover:bg-[#0B2450] disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 flex items-center justify-center gap-2"
              >
                {loading ? (
                  <><svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" /></svg>Authenticating…</>
                ) : (
                  <><Shield size={15} />Sign In to Admin Panel</>
                )}
              </button>
              <p className="text-center text-[10px] text-slate-400">Restricted access only. Unauthorised attempts are logged.</p>
        </form>
        </div>
      </motion.div>
    </div>
  );
}
