import { useState } from 'react';
import useAuth from '../../hooks/useAuth';
import Header from '../Header';
import styles from '../../styles/Auth.module.css';

export default function SignupForm() {
  const { signUp, signInWithGoogle, loading } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    const { error } = await signUp({ email, password });
    if (error) {
      if (
        error.message &&
        (error.message.toLowerCase().includes('user already registered') ||
         error.message.toLowerCase().includes('already exists') ||
         error.message.toLowerCase().includes('duplicate'))
      ) {
        setError('An account with this email already exists. Please log in or use a different email.');
      } else {
        setError(error.message || 'Sign up failed. Please try again.');
      }
    } else {
      setSuccess('Sign up successful! Please check your email to verify your account.');
      setEmail('');
      setPassword('');
    }
  };

  const handleGoogleSignup = async () => {
    setError(null);
    setSuccess(null);
    const { error } = await signInWithGoogle();
    if (error) {
      setError(error.message || 'Google sign-in failed. Please try again.');
    }
  };

  return (
    <>
      <div className={styles.loginsignup}>
        <div className={styles.left}>
          <h1>
            Track 
            <em> Smarter</em> 🧠
            <br/>
            Spend
            <em> Smarter</em> 💰  
          </h1>
          <ul>
            <li>Track your expenses easily</li>
            <li>Set budgets and monitor spending</li>
            <li>Visualize your financial health</li>
            <li>Secure and private with Supabase</li>
          </ul>
        </div>
        <div className={styles.right}>
          <form className={styles.form} onSubmit={handleSubmit} aria-label="Sign up form">
            <h2>Sign Up</h2>
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
              aria-label="Email"
              autoComplete="email"
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
              aria-label="Password"
              autoComplete="new-password"
            />
            <button type="submit" disabled={loading}>Sign Up</button>
            <div className={styles.divider}>
              <span>or</span>
            </div>
            <button
              type="button"
              className={styles.googleBtn}
              onClick={handleGoogleSignup}
              disabled={loading}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
              </svg>
              Continue with Google
            </button>
            {error && <p className={styles.error}>{error}</p>}
            {success && <p className={styles.success}>{success}</p>}
            <span style={{ color: '#333' }}>Already have an account? 
            <a href="/login" style={{ color: '#0909ddff', textDecoration: 'underline', fontWeight: 600 }}> Log in</a></span>
          </form>
        </div>
      </div>
    </>
  );
}
