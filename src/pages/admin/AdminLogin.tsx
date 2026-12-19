import React, { useState } from 'react';
import {
  Shield,
  Lock,
  Mail,
  AlertCircle,
  ArrowLeft,
  Eye,
  EyeOff,
  CheckCircle2,
  KeyRound,
  LogIn
} from 'lucide-react';
import { useAuth, AUTHORIZED_ADMIN_EMAIL, formatGoogleAuthError } from '../../context/AuthContext';
import { useTravel } from '../../context/TravelContext';
import { Logo } from '../../components/common/Logo';

interface AdminLoginProps {
  onBackToHome: () => void;
}

export const AdminLogin: React.FC<AdminLoginProps> = ({ onBackToHome }) => {
  const {
    user,
    isAdmin,
    authError,
    clearAuthError,
    signInWithEmail,
    signUpWithEmail,
    resetPassword,
    signInWithGoogle,
    signInWithGoogleRedirect,
    logout
  } = useAuth();
  const { settings } = useTravel();

  // Form states
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [showRedirectFallback, setShowRedirectFallback] = useState(false);

  // Mode: 'login' | 'forgot' | 'first-time'
  const [mode, setMode] = useState<'login' | 'forgot' | 'first-time'>('login');

  const handleEmailPasswordLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (!email || !password) {
      setErrorMsg('Please enter both your administrator email and password.');
      return;
    }

    setLoading(true);
    try {
      await signInWithEmail(email, password);
      // On success, AuthProvider's onAuthStateChanged triggers and isAdmin updates,
      // redirecting directly to AdminDashboard via AdminApp.
    } catch (err: any) {
      console.error('Admin login error:', err);
      const code = err.code || '';
      if (code === 'auth/user-not-found' || code === 'auth/invalid-credential') {
        setErrorMsg('Invalid email or password. If you haven\'t set up a password yet, use "Set/Reset Password".');
      } else if (code === 'auth/wrong-password') {
        setErrorMsg('Incorrect password. Please verify your credentials or reset your password.');
      } else if (code === 'auth/too-many-requests') {
        setErrorMsg('Too many unsuccessful attempts. Please wait a moment or reset your password.');
      } else {
        setErrorMsg(err.message || 'Authentication failed. Please verify your credentials.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (!email) {
      setErrorMsg('Please enter your administrator email to receive a password reset link.');
      return;
    }

    setLoading(true);
    try {
      await resetPassword(email);
      setSuccessMsg(`Password reset instructions sent to ${email}. Check your inbox.`);
    } catch (err: any) {
      console.error('Password reset error:', err);
      setErrorMsg(err.message || 'Failed to send password reset email. Please verify the address.');
    } finally {
      setLoading(false);
    }
  };

  const handleFirstTimeSetup = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (!email || !password) {
      setErrorMsg('Please enter your authorized admin email and a secure password.');
      return;
    }

    if (password.length < 6) {
      setErrorMsg('Password must be at least 6 characters long.');
      return;
    }

    setLoading(true);
    try {
      await signUpWithEmail(email, password);
      setSuccessMsg('Admin credentials created successfully. Verifying permissions...');
    } catch (err: any) {
      console.error('Setup error:', err);
      if (err.code === 'auth/email-already-in-use') {
        // Account exists, try signing in or resetting password
        setErrorMsg('Account already exists. Please use "Sign In" or reset your password.');
        setMode('login');
      } else {
        setErrorMsg(err.message || 'Failed to initialize admin credentials.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setErrorMsg('');
    setSuccessMsg('');
    clearAuthError();
    setShowRedirectFallback(false);
    setLoading(true);
    try {
      const method = await signInWithGoogle();
      if (method === 'redirect') {
        setSuccessMsg('Redirecting to Google Sign-In...');
        return;
      }
      setLoading(false);
    } catch (err: any) {
      console.error('Google login error:', err);
      const formatted = formatGoogleAuthError(err);
      if (formatted) {
        setErrorMsg(formatted);
        const code = err?.code || '';
        if (code !== 'auth/unauthorized-domain' && code !== 'auth/operation-not-allowed') {
          setShowRedirectFallback(true);
        }
      }
      setLoading(false);
    }
  };

  const handleGoogleRedirectLogin = async () => {
    setErrorMsg('');
    setSuccessMsg('Redirecting to Google Sign-In...');
    clearAuthError();
    setLoading(true);
    try {
      await signInWithGoogleRedirect();
    } catch (err: any) {
      console.error('Google redirect login error:', err);
      setSuccessMsg('');
      setErrorMsg(formatGoogleAuthError(err));
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-stone-950 flex flex-col justify-center items-center px-4 py-12 text-stone-100">
      <div className="w-full max-w-md space-y-8 animate-fadeIn">
        {/* Top Brand Header */}
        <div className="text-center space-y-3">
          <Logo size="xl" showText={false} className="justify-center" />
          <div>
            <h1 className="font-serif text-3xl font-bold text-white tracking-tight">
              {settings.brandName || 'The Travelist'} CMS
            </h1>
            <p className="text-stone-400 text-xs sm:text-sm mt-1">
              Private Expedition & Content Management Panel
            </p>
          </div>
        </div>

        {/* Card */}
        <div className="bg-stone-900/90 border border-stone-800 rounded-3xl p-6 sm:p-8 shadow-2xl backdrop-blur-sm space-y-6">
          {/* State 1: User is logged in, but not authorized as admin */}
          {user && !isAdmin ? (
            <div className="space-y-5 text-center">
              <div className="w-14 h-14 bg-rose-500/10 border border-rose-500/30 text-rose-400 rounded-2xl flex items-center justify-center mx-auto shadow-inner">
                <Lock className="w-7 h-7" />
              </div>
              <div>
                <h3 className="font-serif text-xl font-bold text-white">Access Restricted</h3>
                <p className="text-xs text-stone-400 leading-relaxed mt-1">
                  You are currently signed in as <strong className="text-stone-200">{user.email}</strong>.
                  This account does not have administrator privileges.
                </p>
              </div>

              <div className="bg-stone-800/60 border border-stone-700/60 rounded-xl p-3 text-xs text-stone-400 text-left">
                <p>
                  To manage trips, bookings, banners, and settings, please log in using an authorized administrator email.
                </p>
              </div>

              <div className="pt-2 space-y-2.5">
                <button
                  type="button"
                  onClick={logout}
                  className="w-full py-3 bg-stone-800 hover:bg-stone-700 text-stone-200 font-semibold rounded-xl text-xs transition-colors flex items-center justify-center gap-2"
                >
                  <LogIn className="w-4 h-4" />
                  <span>Sign Out & Switch Account</span>
                </button>
                <button
                  type="button"
                  onClick={onBackToHome}
                  className="w-full py-2.5 text-stone-400 hover:text-stone-300 text-xs transition-colors"
                >
                  Return to Public Website
                </button>
              </div>
            </div>
          ) : (
            /* State 2: Unauthenticated - Show Admin Login */
            <div className="space-y-6">
              {/* Security Header Banner */}
              <div className="bg-stone-800/50 border border-stone-700/50 rounded-2xl p-3.5 flex items-start gap-3 text-xs text-stone-300">
                <Shield className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-white block">Authorized Admin Portal</span>
                  <p className="text-stone-400 text-[11px] mt-0.5 leading-relaxed">
                    Direct access is restricted to verified administrators. All administrative operations are monitored and securely logged.
                  </p>
                </div>
              </div>

              {/* Feedback Alerts */}
              {(errorMsg || authError) && (
                <div className="flex items-start gap-2.5 p-3.5 bg-rose-950/60 border border-rose-800/80 rounded-xl text-rose-300 text-xs animate-shake">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{errorMsg || authError}</span>
                </div>
              )}

              {successMsg && (
                <div className="flex items-start gap-2.5 p-3.5 bg-emerald-950/60 border border-emerald-800/80 rounded-xl text-emerald-300 text-xs">
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{successMsg}</span>
                </div>
              )}

              {/* Mode: Standard Email/Password Login */}
              {mode === 'login' && (
                <form onSubmit={handleEmailPasswordLogin} className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-stone-300 mb-1.5 uppercase tracking-wider">
                      Admin Email
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-stone-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder={AUTHORIZED_ADMIN_EMAIL}
                        required
                        autoComplete="email"
                        className="w-full bg-stone-950 border border-stone-800 rounded-xl pl-10 pr-4 py-3 text-sm text-stone-100 placeholder-stone-600 focus:outline-none focus:border-amber-500 transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label className="block text-xs font-semibold text-stone-300 uppercase tracking-wider">
                        Password
                      </label>
                      <button
                        type="button"
                        onClick={() => {
                          setMode('forgot');
                          setErrorMsg('');
                          setSuccessMsg('');
                        }}
                        className="text-[11px] text-amber-400 hover:text-amber-300 transition-colors"
                      >
                        Forgot password?
                      </button>
                    </div>
                    <div className="relative">
                      <Lock className="w-4 h-4 text-stone-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type={showPassword ? 'text' : 'password'}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••••••"
                        required
                        autoComplete="current-password"
                        className="w-full bg-stone-950 border border-stone-800 rounded-xl pl-10 pr-11 py-3 text-sm text-stone-100 placeholder-stone-600 focus:outline-none focus:border-amber-500 transition-colors"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3.5 top-1/2 -translate-y-1/2 text-stone-500 hover:text-stone-300 transition-colors"
                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-stone-950 font-bold py-3.5 px-4 rounded-xl shadow-lg transition-all hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50 text-sm flex items-center justify-center gap-2 mt-2"
                  >
                    {loading ? (
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 border-2 border-stone-950 border-t-transparent rounded-full animate-spin" />
                        <span>Authenticating Admin...</span>
                      </div>
                    ) : (
                      <>
                        <LogIn className="w-4 h-4" />
                        <span>Sign In to Admin Dashboard</span>
                      </>
                    )}
                  </button>

                  {/* Quick Setup / Help Link */}
                  <div className="pt-1 text-center">
                    <button
                      type="button"
                      onClick={() => {
                        setMode('first-time');
                        setErrorMsg('');
                        setSuccessMsg('');
                      }}
                      className="text-[11px] text-stone-400 hover:text-stone-300 transition-colors inline-flex items-center gap-1"
                    >
                      <KeyRound className="w-3 h-3 text-amber-500" />
                      <span>First time setting up your admin password?</span>
                    </button>
                  </div>
                </form>
              )}

              {/* Mode: Forgot Password */}
              {mode === 'forgot' && (
                <form onSubmit={handleForgotPassword} className="space-y-4">
                  <div className="space-y-1">
                    <h4 className="text-sm font-bold text-white">Reset Admin Password</h4>
                    <p className="text-xs text-stone-400">
                      Enter your authorized administrator email address. We will send you a secure link to reset your password.
                    </p>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-stone-300 mb-1.5 uppercase tracking-wider">
                      Admin Email
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-stone-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder={AUTHORIZED_ADMIN_EMAIL}
                        required
                        className="w-full bg-stone-950 border border-stone-800 rounded-xl pl-10 pr-4 py-3 text-sm text-stone-100 placeholder-stone-600 focus:outline-none focus:border-amber-500 transition-colors"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold py-3 px-4 rounded-xl shadow-lg transition-all text-sm disabled:opacity-50"
                  >
                    {loading ? 'Sending Instructions...' : 'Send Password Reset Email'}
                  </button>

                  <div className="text-center pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        setMode('login');
                        setErrorMsg('');
                        setSuccessMsg('');
                      }}
                      className="text-xs text-stone-400 hover:text-stone-200 transition-colors"
                    >
                      &larr; Back to Admin Sign In
                    </button>
                  </div>
                </form>
              )}

              {/* Mode: First-Time Setup */}
              {mode === 'first-time' && (
                <form onSubmit={handleFirstTimeSetup} className="space-y-4">
                  <div className="space-y-1">
                    <h4 className="text-sm font-bold text-white">Initialize Admin Password</h4>
                    <p className="text-xs text-stone-400">
                      If your authorized admin email has not yet registered a password in Firebase, set it up here.
                    </p>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-stone-300 mb-1.5 uppercase tracking-wider">
                      Admin Email
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-stone-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder={AUTHORIZED_ADMIN_EMAIL}
                        required
                        className="w-full bg-stone-950 border border-stone-800 rounded-xl pl-10 pr-4 py-3 text-sm text-stone-100 placeholder-stone-600 focus:outline-none focus:border-amber-500 transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-stone-300 mb-1.5 uppercase tracking-wider">
                      New Password (Min 6 chars)
                    </label>
                    <div className="relative">
                      <Lock className="w-4 h-4 text-stone-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type={showPassword ? 'text' : 'password'}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••••••"
                        required
                        minLength={6}
                        className="w-full bg-stone-950 border border-stone-800 rounded-xl pl-10 pr-11 py-3 text-sm text-stone-100 placeholder-stone-600 focus:outline-none focus:border-amber-500 transition-colors"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3.5 top-1/2 -translate-y-1/2 text-stone-500 hover:text-stone-300 transition-colors"
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold py-3 px-4 rounded-xl shadow-lg transition-all text-sm disabled:opacity-50"
                  >
                    {loading ? 'Setting Up...' : 'Set Admin Password & Sign In'}
                  </button>

                  <div className="text-center pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        setMode('login');
                        setErrorMsg('');
                        setSuccessMsg('');
                      }}
                      className="text-xs text-stone-400 hover:text-stone-200 transition-colors"
                    >
                      &larr; Back to Admin Sign In
                    </button>
                  </div>
                </form>
              )}

              {/* Divider & Google Alternative */}
              <div className="relative pt-2">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-stone-800" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-stone-900 px-3 text-stone-500 text-[10px] tracking-wider">
                    Or sign in with Google
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleGoogleLogin}
                disabled={loading}
                className="w-full flex items-center justify-center gap-3 bg-stone-800/80 hover:bg-stone-800 text-stone-200 hover:text-white font-medium py-3 px-4 rounded-xl border border-stone-700/80 transition-all text-xs disabled:opacity-50"
              >
                <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
                  <path
                    fill="#4285F4"
                    d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.8-2.4 3.66v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.15z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.26 21.36 7.33 24 12 24z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.14-1.55.38-2.27V6.58H1.25C.45 8.17 0 9.99 0 12s.45 3.83 1.25 5.42l4.03-3.15z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.33 0 3.26 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98z"
                  />
                </svg>
                <span>Sign in with Google Admin</span>
              </button>

              {showRedirectFallback && (
                <div className="text-center">
                  <button
                    type="button"
                    onClick={handleGoogleRedirectLogin}
                    disabled={loading}
                    className="text-[11px] text-amber-400 hover:text-amber-300 underline transition-colors disabled:opacity-50"
                  >
                    Popup blocked or not opening? Sign in with Google via redirect
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Footer Back to Customer Site */}
          <div className="pt-2 text-center border-t border-stone-800/80">
            <button
              type="button"
              onClick={onBackToHome}
              className="inline-flex items-center gap-1.5 text-xs text-stone-400 hover:text-stone-200 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Public Website</span>
            </button>
          </div>
        </div>

        {/* Security Note */}
        <p className="text-[11px] text-stone-500 text-center">
          Encrypted 256-bit TLS Connection &bull; All changes sync live to Firestore
        </p>
      </div>
    </div>
  );
};
