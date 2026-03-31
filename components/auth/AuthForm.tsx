'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Eye, EyeOff, Mail } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';

interface AuthFormProps {
  mode: 'login' | 'signup';
}

export default function AuthForm({ mode }: AuthFormProps) {
  const router = useRouter();
  const supabase = createClient();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [magicLinkSent, setMagicLinkSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      if (mode === 'signup') {
        const { error: signUpError } = await supabase.auth.signUp({
          email,
          password,
        });
        if (signUpError) throw signUpError;
        router.push('/onboarding');
      } else {
        const { error: signInError } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (signInError) throw signInError;
        router.push('/dashboard');
      }
    } catch (err: any) {
      setError(err.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  const handleMagicLink = async () => {
    if (!email) {
      setError('Please enter your email first');
      return;
    }
    setLoading(true);
    setError('');

    try {
      const { error: magicError } = await supabase.auth.signInWithOtp({
        email,
        options: {
          emailRedirectTo: `${window.location.origin}/auth/callback`,
        },
      });
      if (magicError) throw magicError;
      setMagicLinkSent(true);
    } catch (err: any) {
      setError(err.message || 'Failed to send magic link');
    } finally {
      setLoading(false);
    }
  };

  if (magicLinkSent) {
    return (
      <div className="w-full max-w-md mx-auto">
        <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-8 text-center">
          <Mail className="w-12 h-12 text-[#C8A951] mx-auto mb-4" />
          <h3
            className="text-xl text-[#F5F2ED] mb-2"
            style={{ fontFamily: 'Georgia, serif' }}
          >
            Check your email
          </h3>
          <p className="text-[#F5F2ED]/70 text-sm">
            We sent a magic link to <strong className="text-[#C8A951]">{email}</strong>.
            Click the link to sign in.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-md mx-auto">
      <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-8">
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Email */}
          <div>
            <label htmlFor="email" className="block text-sm text-[#F5F2ED]/70 mb-1.5">
              Email
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="you@example.com"
              className="border border-[#F5F2ED]/20 rounded-lg px-4 py-3 w-full bg-white/5 text-[#F5F2ED] placeholder:text-[#F5F2ED]/30 focus:border-[#C8A951] focus:ring-1 focus:ring-[#C8A951] outline-none transition-colors"
            />
          </div>

          {/* Password */}
          <div>
            <label htmlFor="password" className="block text-sm text-[#F5F2ED]/70 mb-1.5">
              Password
            </label>
            <div className="relative">
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="••••••••"
                className="border border-[#F5F2ED]/20 rounded-lg px-4 py-3 w-full bg-white/5 text-[#F5F2ED] placeholder:text-[#F5F2ED]/30 focus:border-[#C8A951] focus:ring-1 focus:ring-[#C8A951] outline-none transition-colors pr-12"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#F5F2ED]/50 hover:text-[#F5F2ED] transition-colors"
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* Error */}
          {error && (
            <p className="text-red-400 text-sm">{error}</p>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#C8A951] text-[#1B2A4A] rounded-lg py-3 font-semibold hover:bg-[#C8A951]/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Loading...' : mode === 'signup' ? 'Create Account' : 'Sign In'}
          </button>
        </form>

        {/* OR Divider */}
        <div className="flex items-center gap-3 my-6">
          <div className="flex-1 h-px bg-white/10" />
          <span className="text-[#F5F2ED]/40 text-xs uppercase tracking-wider">or</span>
          <div className="flex-1 h-px bg-white/10" />
        </div>

        {/* Magic Link */}
        <button
          onClick={handleMagicLink}
          disabled={loading}
          className="w-full border border-[#C8A951]/30 text-[#C8A951] rounded-lg py-3 font-medium hover:bg-[#C8A951]/10 transition-colors disabled:opacity-50"
        >
          Continue with magic link
        </button>

        {/* Toggle */}
        <p className="text-center text-[#F5F2ED]/50 text-sm mt-6">
          {mode === 'signup' ? (
            <>
              Already have an account?{' '}
              <a href="/auth/login" className="text-[#C8A951] hover:underline">
                Sign in
              </a>
            </>
          ) : (
            <>
              Don&apos;t have an account?{' '}
              <a href="/auth/signup" className="text-[#C8A951] hover:underline">
                Sign up
              </a>
            </>
          )}
        </p>
      </div>
    </div>
  );
}
