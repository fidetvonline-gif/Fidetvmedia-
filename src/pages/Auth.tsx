import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, ArrowLeft, CheckCircle2, Loader2, Tv } from 'lucide-react';
import { supabase } from '@/lib/supabase';

type Mode = 'signin' | 'signup' | 'forgot' | 'reset';

export default function Auth() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<Mode>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Arriving from the password-reset email link: Supabase fires
  // PASSWORD_RECOVERY (and the URL hash carries type=recovery).
  useEffect(() => {
    if (window.location.hash.includes('type=recovery')) setMode('reset');
    const { data: sub } = supabase.auth.onAuthStateChange((event) => {
      if (event === 'PASSWORD_RECOVERY') setMode('reset');
    });
    return () => sub.subscription.unsubscribe();
  }, []);

  const switchMode = (m: Mode) => { setMode(m); setError(''); setSuccess(''); };

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(''); setSuccess(''); setLoading(true);
    try {
      if (mode === 'forgot') {
        const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
          redirectTo: `${window.location.origin}/auth`,
        });
        if (error) throw error;
        setSuccess('Password reset link sent. Check your email (including spam) and click the link to set a new password.');
      } else if (mode === 'reset') {
        if (password.length < 6) throw new Error('Password must be at least 6 characters.');
        if (password !== confirm) throw new Error('Passwords do not match.');
        const { error } = await supabase.auth.updateUser({ password });
        if (error) throw error;
        setSuccess('Password updated. You can now sign in with your new password.');
        setPassword(''); setConfirm('');
        setTimeout(() => switchMode('signin'), 1500);
      } else if (mode === 'signup') {
        const { error } = await supabase.auth.signUp({ email: email.trim(), password });
        if (error) throw error;
        setSuccess('Account created. Check your email to confirm, then sign in.');
        switchMode('signin');
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
        if (error) throw error;
        navigate('/');
      }
    } catch (err: any) {
      setError(err?.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  const title = mode === 'forgot' ? 'Forgot password'
    : mode === 'reset' ? 'Set a new password'
    : mode === 'signup' ? 'Create your account' : 'Welcome back';
  const subtitle = mode === 'forgot'
    ? 'Enter your account email and we will send you a reset link.'
    : mode === 'reset' ? 'Choose a new password for your FideTV account.'
    : 'Sign in to FideTV Media Studio.';

  const inputCls = 'w-full rounded-xl border border-white/10 bg-white/5 px-11 py-3 text-white placeholder:text-white/40 outline-none focus:border-red-500/60 focus:ring-2 focus:ring-red-500/20';

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#0a0a12] px-4 py-10 text-white">
      <div className="w-full max-w-md rounded-3xl border border-white/10 bg-white/[0.03] p-8 shadow-2xl">
        <Link to="/" className="mb-6 flex items-center gap-2 text-sm text-white/60 hover:text-white">
          <ArrowLeft size={16} /> Back to FideTV
        </Link>
        <div className="mb-6 flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-red-600"><Tv size={22} /></span>
          <div>
            <h1 className="text-xl font-bold">{title}</h1>
            <p className="text-sm text-white/55">{subtitle}</p>
          </div>
        </div>

        {error && <div className="mb-4 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-200">{error}</div>}
        {success && (
          <div className="mb-4 flex gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-200">
            <CheckCircle2 size={18} className="shrink-0" /> {success}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode !== 'reset' && (
            <div className="relative">
              <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" />
              <input type="email" required autoComplete="email" placeholder="Email address"
                value={email} onChange={(e) => setEmail(e.target.value)} className={inputCls} />
            </div>
          )}
          {mode !== 'forgot' && (
            <div className="relative">
              <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" />
              <input type={showPw ? 'text' : 'password'} required
                autoComplete={mode === 'signin' ? 'current-password' : 'new-password'}
                placeholder={mode === 'reset' ? 'New password' : 'Password'}
                value={password} onChange={(e) => setPassword(e.target.value)} className={inputCls} />
              <button type="button" aria-label={showPw ? 'Hide password' : 'Show password'}
                onClick={() => setShowPw(!showPw)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40 hover:text-white">
                {showPw ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          )}
          {mode === 'reset' && (
            <div className="relative">
              <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" />
              <input type={showPw ? 'text' : 'password'} required autoComplete="new-password"
                placeholder="Confirm new password"
                value={confirm} onChange={(e) => setConfirm(e.target.value)} className={inputCls} />
            </div>
          )}

          {mode === 'signin' && (
            <div className="text-right">
              <button type="button" onClick={() => switchMode('forgot')}
                className="text-sm font-medium text-red-400 hover:text-red-300">
                Forgot password?
              </button>
            </div>
          )}

          <button type="submit" disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-red-600 py-3 font-semibold transition hover:bg-red-500 disabled:opacity-60">
            {loading && <Loader2 size={18} className="animate-spin" />}
            {mode === 'forgot' ? 'Send reset link'
              : mode === 'reset' ? 'Update password'
              : mode === 'signup' ? 'Create account' : 'Sign in'}
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-white/55">
          {mode === 'forgot' || mode === 'reset' ? (
            <button type="button" onClick={() => switchMode('signin')} className="font-medium text-red-400 hover:text-red-300">
              ← Back to sign in
            </button>
          ) : mode === 'signin' ? (
            <>No account yet?{' '}
              <button type="button" onClick={() => switchMode('signup')} className="font-medium text-red-400 hover:text-red-300">Create one</button></>
          ) : (
            <>Already have an account?{' '}
              <button type="button" onClick={() => switchMode('signin')} className="font-medium text-red-400 hover:text-red-300">Sign in</button></>
          )}
        </div>
      </div>
    </div>
  );
}
