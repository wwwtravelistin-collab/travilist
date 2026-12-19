import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  User,
  onAuthStateChanged,
  signInWithPopup,
  signInWithRedirect,
  getRedirectResult,
  browserLocalPersistence,
  setPersistence,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  signOut
} from 'firebase/auth';
import { auth, googleProvider } from '../lib/firebase';

export const AUTHORIZED_ADMIN_EMAIL = 'www.travelist.in@gmail.com';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  isAdmin: boolean;
  authError: string;
  clearAuthError: () => void;
  signInWithEmail: (email: string, password: string) => Promise<void>;
  signUpWithEmail: (email: string, password: string) => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
  signInWithGoogle: () => Promise<'popup' | 'redirect'>;
  signInWithGoogleRedirect: () => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  loading: true,
  isAdmin: false,
  authError: '',
  clearAuthError: () => {},
  signInWithEmail: async () => {},
  signUpWithEmail: async () => {},
  resetPassword: async () => {},
  signInWithGoogle: async () => 'popup',
  signInWithGoogleRedirect: async () => {},
  logout: async () => {}
});

function isAuthorizedAdminUser(currentUser: User | null): boolean {
  if (!currentUser) return false;
  const currentEmail = currentUser.email?.toLowerCase().trim() || '';
  return (
    currentEmail === AUTHORIZED_ADMIN_EMAIL.toLowerCase().trim() &&
    currentUser.emailVerified === true
  );
}

function unauthorizedAccountMessage(currentUser: User): string {
  const email = currentUser.email?.toLowerCase().trim() || 'this account';
  if (email === AUTHORIZED_ADMIN_EMAIL.toLowerCase().trim() && !currentUser.emailVerified) {
    return `Please verify ${AUTHORIZED_ADMIN_EMAIL} before signing in, or sign in directly with Google.`;
  }
  return `Access denied for "${email}". Only ${AUTHORIZED_ADMIN_EMAIL} is authorized to access the Admin Panel.`;
}

function isAuthorizedAdminEmail(email: string): boolean {
  return email.toLowerCase().trim() === AUTHORIZED_ADMIN_EMAIL.toLowerCase().trim();
}

export function formatGoogleAuthError(error: any): string {
  const code = error?.code || '';
  const hostname = typeof window !== 'undefined' ? window.location.hostname : 'this domain';

  switch (code) {
    case 'auth/unauthorized-domain':
      return `Google Sign-In is not yet authorized for "${hostname}". Add "${hostname}" in Firebase Console → Authentication → Settings → Authorized domains.`;
    case 'auth/operation-not-allowed':
      return 'Google Sign-In provider is not enabled in Firebase Console → Authentication → Sign-in method.';
    case 'auth/popup-blocked':
      return 'Your browser blocked the Google Sign-In popup. Redirecting to Google Sign-In instead...';
    case 'auth/popup-closed-by-user':
    case 'auth/cancelled-popup-request':
      return '';
    case 'auth/network-request-failed':
      return 'Network error during Google Sign-In. Please check your connection and try again.';
    case 'auth/account-exists-with-different-credential':
      return 'An account already exists with this email using a different sign-in method. Please sign in with email and password or link the Google account in Firebase Console.';
    case 'auth/web-storage-unsupported':
      return 'Browser storage is blocked or unsupported. Please enable cookies/storage and try again.';
    default:
      return error?.message || 'Google sign-in was interrupted or failed. Please try again.';
  }
}

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const [authError, setAuthError] = useState('');

  useEffect(() => {
    let isMounted = true;
    let authStateReady = false;
    let redirectReady = false;

    const finalizeLoading = () => {
      if (isMounted && authStateReady && redirectReady) {
        setLoading(false);
      }
    };

    const enforceAdminOnly = async (candidate: User | null) => {
      if (!isMounted) return;
      if (!candidate) {
        setUser(null);
        setIsAdmin(false);
        return;
      }

      if (isAuthorizedAdminUser(candidate)) {
        setUser(candidate);
        setIsAdmin(true);
        setAuthError('');
      } else {
        const message = unauthorizedAccountMessage(candidate);
        setUser(null);
        setIsAdmin(false);
        setAuthError(message);
        try {
          await signOut(auth);
        } catch (err) {
          console.error('Error signing out unauthorized account:', err);
        }
      }
    };

    // Ensure local persistence so login survives refreshes
    setPersistence(auth, browserLocalPersistence).catch((err) => {
      console.warn('Could not set auth persistence:', err);
    });

    // Complete redirect-based Google Sign-In if returning from Google OAuth
    getRedirectResult(auth)
      .then(async (result) => {
        if (!isMounted) return;
        if (result?.user) {
          await enforceAdminOnly(result.user);
        }
      })
      .catch((error) => {
        if (!isMounted) return;
        console.error('Error completing Google redirect sign-in:', error);
        const message = formatGoogleAuthError(error);
        if (message) {
          setAuthError(message);
        }
      })
      .finally(() => {
        redirectReady = true;
        finalizeLoading();
      });

    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (!isMounted) return;
      await enforceAdminOnly(currentUser);
      authStateReady = true;
      finalizeLoading();
    });

    return () => {
      isMounted = false;
      unsubscribe();
    };
  }, []);

  const clearAuthError = () => setAuthError('');

  const handleSignInWithEmail = async (email: string, password: string) => {
    setAuthError('');
    if (!isAuthorizedAdminEmail(email)) {
      throw new Error(`Access denied. Only ${AUTHORIZED_ADMIN_EMAIL} is authorized to access the Admin Panel.`);
    }
    try {
      await setPersistence(auth, browserLocalPersistence);
      const cred = await signInWithEmailAndPassword(auth, email.trim(), password);
      if (!isAuthorizedAdminUser(cred.user)) {
        const message = unauthorizedAccountMessage(cred.user);
        await signOut(auth);
        throw new Error(message);
      }
    } catch (error) {
      console.error('Error signing in with email & password:', error);
      throw error;
    }
  };

  const handleSignUpWithEmail = async (email: string, password: string) => {
    setAuthError('');
    if (!isAuthorizedAdminEmail(email)) {
      throw new Error(`Access denied. Only ${AUTHORIZED_ADMIN_EMAIL} is authorized to access the Admin Panel.`);
    }
    try {
      await setPersistence(auth, browserLocalPersistence);
      const cred = await createUserWithEmailAndPassword(auth, email.trim(), password);
      if (!isAuthorizedAdminUser(cred.user)) {
        const message = unauthorizedAccountMessage(cred.user);
        await signOut(auth);
        throw new Error(message);
      }
    } catch (error) {
      console.error('Error creating admin account with email & password:', error);
      throw error;
    }
  };

  const handleResetPassword = async (email: string) => {
    if (!isAuthorizedAdminEmail(email)) {
      throw new Error(`Access denied. Only ${AUTHORIZED_ADMIN_EMAIL} is authorized to access the Admin Panel.`);
    }
    try {
      await sendPasswordResetEmail(auth, email.trim());
    } catch (error) {
      console.error('Error sending password reset email:', error);
      throw error;
    }
  };

  const handleSignInWithGoogleRedirect = async () => {
    setAuthError('');
    await setPersistence(auth, browserLocalPersistence);
    googleProvider.setCustomParameters({ prompt: 'select_account' });
    await signInWithRedirect(auth, googleProvider);
  };

  const handleSignInWithGoogle = async (): Promise<'popup' | 'redirect'> => {
    setAuthError('');
    await setPersistence(auth, browserLocalPersistence);
    googleProvider.setCustomParameters({ prompt: 'select_account' });

    try {
      const result = await signInWithPopup(auth, googleProvider);
      if (!isAuthorizedAdminUser(result.user)) {
        const message = unauthorizedAccountMessage(result.user);
        setUser(null);
        setIsAdmin(false);
        setAuthError(message);
        await signOut(auth);
      }
      return 'popup';
    } catch (error: any) {
      const code = error?.code || '';
      // Automatically fall back to redirect when popup is blocked or unsupported
      if (
        code === 'auth/popup-blocked' ||
        code === 'auth/operation-not-supported-in-this-environment'
      ) {
        console.warn(`Popup sign-in unavailable (${code}); falling back to redirect sign-in.`);
        await signInWithRedirect(auth, googleProvider);
        return 'redirect';
      }
      console.error('Error signing in with Google:', error);
      throw error;
    }
  };

  const handleLogout = async () => {
    setAuthError('');
    try {
      await signOut(auth);
      setUser(null);
      setIsAdmin(false);
    } catch (error) {
      console.error('Error signing out:', error);
      throw error;
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isAdmin,
        authError,
        clearAuthError,
        signInWithEmail: handleSignInWithEmail,
        signUpWithEmail: handleSignUpWithEmail,
        resetPassword: handleResetPassword,
        signInWithGoogle: handleSignInWithGoogle,
        signInWithGoogleRedirect: handleSignInWithGoogleRedirect,
        logout: handleLogout
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
