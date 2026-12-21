'use client';

import { useState } from 'react';
import { login, signup } from '@/features/auth/actions';
import { FormField } from '@/components/ui/FormField';

export function LoginForm() {
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleAction(
    action: (formData: FormData) => Promise<{ error?: string } | undefined>,
    formData: FormData
  ) {
    setLoading(true);
    setError(null);
    const res = await action(formData);
    if (res?.error) {
      setError(res.error);
      setLoading(false);
    }
  }

  return (
    <form className="space-y-4">
      <FormField
        id="email"
        name="email"
        type="email"
        label="Email"
        required
        placeholder="you@email.com"
      />

      <FormField
        id="password"
        name="password"
        type="password"
        label="Password"
        required
        minLength={6}
        placeholder="At least 6 characters"
      />

      {error && <p className="text-sm text-red-500">{error}</p>}

      <div className="flex gap-3 pt-2">
        <button
          type="submit"
          disabled={loading}
          formAction={(fd) => handleAction(login, fd)}
          className="flex-1 rounded bg-black text-white py-2 font-medium disabled:opacity-50"
        >
          Sign In
        </button>
        <button
          type="submit"
          disabled={loading}
          formAction={(fd) => handleAction(signup, fd)}
          className="flex-1 rounded border py-2 font-medium disabled:opacity-50"
        >
          Sign Up
        </button>
      </div>
    </form>
  );
}
