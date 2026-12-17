'use client';

import { useState } from 'react';
import { login, signup } from '@/features/auth/actions';

export default function LoginPage() {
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
    <main className="mx-auto max-w-sm py-20 px-4">
      <h1 className="text-2xl font-bold mb-6">Masuk ke Changelog Hub</h1>

      <form className="space-y-4">
        <div>
          <label htmlFor="email" className="block text-sm font-medium mb-1">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            className="w-full rounded border px-3 py-2 text-black"
            placeholder="kamu@email.com"
          />
        </div>

        <div>
          <label htmlFor="password" className="block text-sm font-medium mb-1">
            Password
          </label>
          <input
            id="password"
            name="password"
            type="password"
            required
            minLength={6}
            className="w-full rounded border px-3 py-2 text-black"
            placeholder="Minimal 6 karakter"
          />
        </div>

        {error && <p className="text-sm text-red-500">{error}</p>}

        <div className="flex gap-3 pt-2">
          <button
            type="submit"
            disabled={loading}
            formAction={(fd) => handleAction(login, fd)}
            className="flex-1 rounded bg-black text-white py-2 font-medium disabled:opacity-50"
          >
            Masuk
          </button>
          <button
            type="submit"
            disabled={loading}
            formAction={(fd) => handleAction(signup, fd)}
            className="flex-1 rounded border py-2 font-medium disabled:opacity-50"
          >
            Daftar Baru
          </button>
        </div>
      </form>
    </main>
  );
}
