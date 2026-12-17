'use client';

import { createWorkspace } from '@/features/workspaces/actions';
import { useState } from 'react';


export default function WorkspacesPage() {
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(formData: FormData) {
    setLoading(true);
    setError(null);
    const res = await createWorkspace(formData);
    if (res?.error) {
      setError(res.error);
      setLoading(false);
    }
  }

  return (
    <main className="mx-auto max-w-md py-16 px-4">
      <h1 className="text-2xl font-bold mb-2">Buat Workspace Pertama</h1>
      <p className="text-sm text-gray-500 mb-6">
        Semua changelog kamu nantinya akan tersimpan di dalam workspace ini.
      </p>

      <form action={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="name" className="block text-sm font-medium mb-1">
            Nama Workspace
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            placeholder="Misal: Produk Saya"
            className="w-full rounded border px-3 py-2 text-black"
          />
        </div>

        <div>
          <label htmlFor="slug" className="block text-sm font-medium mb-1">
            Slug (URL unik)
          </label>
          <input
            id="slug"
            name="slug"
            type="text"
            required
            placeholder="Misal: produk-saya"
            className="w-full rounded border px-3 py-2 text-black"
          />
        </div>

        {error && <p className="text-sm text-red-500">{error}</p>}

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded bg-black text-white py-2 font-medium disabled:opacity-50"
        >
          {loading ? 'Menyimpan...' : 'Buat Workspace'}
        </button>
      </form>
    </main>
  );
}