'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

type EmailGateProps = {
  redirectTo?: string;
  buttonLabel?: string;
  compact?: boolean;
};

export default function EmailGate({ redirectTo = '/playbook', buttonLabel = 'Get the Playbook', compact = false }: EmailGateProps = {}) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      setStatus('error');
      setErrorMsg('Enter a valid email');
      return;
    }

    setStatus('loading');
    setErrorMsg('');

    try {
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || 'Something went wrong');
      }

      setStatus('success');
      setTimeout(() => {
        window.location.href = redirectTo;
      }, 800);
    } catch (err) {
      setStatus('error');
      setErrorMsg(err instanceof Error ? err.message : 'Something went wrong');
    }
  }

  if (status === 'success') {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-green-50 border border-green-200 text-green-700 rounded-xl px-6 py-4 text-center font-medium"
      >
        You&apos;re in. Loading the playbook.
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={`w-full ${compact ? '' : 'max-w-md'} mx-auto`}>
      <div className={`flex ${compact ? 'flex-col' : 'flex-col sm:flex-row'} gap-3`}>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="your@email.com"
          required
          disabled={status === 'loading'}
          className={`flex-1 ${compact ? 'px-4 py-3' : 'px-5 py-4'} rounded-xl border border-black/10 bg-white text-[#1a1a18] placeholder:text-[#a39e98] focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-100 transition-all`}
        />
        <button
          type="submit"
          disabled={status === 'loading'}
          className={`bg-red-600 hover:bg-red-700 disabled:opacity-60 text-white font-semibold ${compact ? 'px-4 py-3' : 'px-6 py-4'} rounded-xl transition-all hover:shadow-lg hover:shadow-red-600/20 active:scale-[0.98] whitespace-nowrap`}
        >
          {status === 'loading' ? 'Sending...' : buttonLabel}
        </button>
      </div>
      {status === 'error' && (
        <p className="text-sm text-red-600 mt-2 text-center">{errorMsg}</p>
      )}
      <p className="text-xs text-[#a39e98] mt-3 text-center">
        Free. No spam. Unsubscribe anytime.
      </p>
    </form>
  );
}
