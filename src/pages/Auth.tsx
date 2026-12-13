import React, { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, ArrowRight, AlertCircle, CheckCircle2 } from 'lucide-react';
import { getFriendlyErrorMessage } from '@/lib/friendlyError';

export default function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session) {
        checkProfile(session.user.id);
      }
    });
  }, [navigate]);

  const checkProfile = async (userId: string) => {
    try {
      const { data } = await supabase
        .from('profiles')
        .select('username')
        .eq('id', userId)
        .maybeSingle();

      const params = new URLSearchParams(window.location.search);
      const redirectUrl = params.get('redirect');

      if (redirectUrl) {
        navigate(redirectUrl);
      } else if (data?.username) {
        navigate('/profile');
      } else {
        navigate('/onboarding');
      }
    } catch (e) {
      navigate('/profile');
    }
  };

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      if (isLogin) {
        const { data, error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (error) throw error;
        if (data.user) checkProfile(data.user.id);
      } else {
        const { error } = await supabase.auth.signUp({
          email,
          password,
        });
        if (error) throw error;

        setSuccess(true);
      }
    } catch (err: any) {
      setError(getFriendlyErrorMessage(err, 'auth', 'Auth'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[82vh] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-[460px]">
        <div className="bg-[#12161D] border border-[#1E242E] rounded-[8px] p-6 sm:p-10 space-y-8">
          <div className="space-y-2">
            <span className="text-[11px] uppercase tracking-[0.14em] font-medium text-[#9AA3AF] block">
              Account Access
            </span>
            <h1 className="text-[28px] sm:text-[32px] font-display font-bold text-[#F5F7FA] leading-[1.15] tracking-tight">
              {isLogin ? 'Sign in to FideTV' : 'Create your account'}
            </h1>
            <p className="text-[14px] text-[#9AA3AF] leading-[1.55]">
              {isLogin ? 'Enter your credentials to manage your profile and saved activity.' : 'Register an account to access FideTV creator and viewer features.'}
            </p>
          </div>

          {success ? (
            <div className="bg-[#171D27] border border-[#12805C] rounded-[8px] p-6 space-y-4">
              <div className="flex items-center gap-3 text-[#12805C]">
                <CheckCircle2 className="w-6 h-6 shrink-0" />
                <h2 className="text-[18px] font-display font-semibold text-[#F5F7FA]">Check your email</h2>
              </div>
              <p className="text-[14px] text-[#9AA3AF] leading-[1.55]">
                We sent a verification link to <span className="text-[#F5F7FA] font-medium">{email}</span>. Verify your address to continue.
              </p>
              <button
                onClick={() => {
                  setSuccess(false);
                  setIsLogin(true);
                }}
                className="inline-flex items-center justify-center min-h-[44px] px-4 bg-[#F5F7FA] text-[#0B0E13] hover:bg-white font-semibold text-[14px] rounded-[6px] transition-colors duration-150"
              >
                Back to Sign In
              </button>
            </div>
          ) : (
            <div className="space-y-5">
              {error && (
                <div className="bg-[#171D27] border border-[#E10600] rounded-[8px] p-4 flex items-center gap-3 text-[#F5F7FA] text-[14px]">
                  <AlertCircle className="w-5 h-5 text-[#E10600] flex-shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <form onSubmit={handleAuth} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-[14px] font-medium text-[#F5F7FA] block">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9AA3AF]" />
                    <input
                      type="email"
                      required
                      placeholder="you@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full min-h-[44px] bg-[#171D27] border border-[#1E242E] rounded-[6px] pl-10 pr-4 py-2.5 text-[14px] text-[#F5F7FA] placeholder-[#9AA3AF] focus:outline-none focus:border-[#3B82F6] transition-colors duration-150"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[14px] font-medium text-[#F5F7FA] block">Password</label>
                  <div className="relative">
                    <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9AA3AF]" />
                    <input
                      type="password"
                      required
                      placeholder="Enter your password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full min-h-[44px] bg-[#171D27] border border-[#1E242E] rounded-[6px] pl-10 pr-4 py-2.5 text-[14px] text-[#F5F7FA] placeholder-[#9AA3AF] focus:outline-none focus:border-[#3B82F6] transition-colors duration-150"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full min-h-[44px] bg-[#F5F7FA] text-[#0B0E13] hover:bg-white font-semibold text-[14px] px-6 py-3 rounded-[6px] transition-colors duration-150 disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  <span>{loading ? 'Processing...' : isLogin ? 'Sign In' : 'Create Account'}</span>
                  {!loading && <ArrowRight className="w-4 h-4" />}
                </button>
              </form>
            </div>
          )}

          <div className="pt-4 border-t border-[#1E242E] flex items-center justify-between text-[14px]">
            <span className="text-[#9AA3AF]">
              {isLogin ? "Don't have an account?" : "Already registered?"}
            </span>
            <button
              onClick={() => setIsLogin(!isLogin)}
              className="min-h-[44px] px-2 text-[#3B82F6] font-semibold hover:underline"
            >
              {isLogin ? 'Sign Up' : 'Sign In'}
            </button>
          </div>
        </div>

        <p className="text-center mt-6 text-[12px] text-[#9AA3AF]">
          By continuing, you agree to FideTV's <Link to="/policies" className="text-[#3B82F6] hover:underline">Terms of Service</Link>.
        </p>
      </div>
    </div>
  );
}
