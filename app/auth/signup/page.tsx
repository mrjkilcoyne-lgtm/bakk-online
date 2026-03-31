import Link from 'next/link';
import AuthForm from '@/components/auth/AuthForm';

export const dynamic = 'force-dynamic';

export default function SignupPage() {
  return (
    <div className="min-h-screen bg-[#1B2A4A] flex flex-col items-center pt-24 px-4">
      <Link
        href="/"
        className="text-[#C8A951] text-2xl tracking-wide mb-10"
        style={{ fontFamily: 'Georgia, serif' }}
      >
        BACK
      </Link>

      <h1
        className="text-3xl text-[#F5F2ED] mb-2"
        style={{ fontFamily: 'Georgia, serif' }}
      >
        Join BACK
      </h1>
      <p className="text-[#F5F2ED]/70 mb-10">
        No one moves alone.
      </p>

      <AuthForm mode="signup" />
    </div>
  );
}
