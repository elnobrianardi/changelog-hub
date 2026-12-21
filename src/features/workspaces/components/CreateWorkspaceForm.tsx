'use client';

import { useState } from 'react';
import { createWorkspace } from '@/features/workspaces/actions';
import { FormField } from '@/components/ui/FormField';

export function CreateWorkspaceForm() {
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
    <form action={handleSubmit} className="space-y-4">
      <FormField
        id="name"
        name="name"
        type="text"
        label="Workspace Name"
        required
        placeholder="e.g. My Product"
      />

      <FormField
        id="slug"
        name="slug"
        type="text"
        label="Slug (unique URL)"
        required
        placeholder="e.g. my-product"
      />

      {error && <p className="text-sm text-red-500">{error}</p>}

      <button
        type="submit"
        disabled={loading}
        className="w-full rounded bg-black text-white py-2 font-medium disabled:opacity-50"
      >
        {loading ? 'Saving...' : 'Create Workspace'}
      </button>
    </form>
  );
}
