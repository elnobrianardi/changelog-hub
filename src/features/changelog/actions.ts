'use server';

import { createClient } from '@/lib/supabase/server';
import { revalidatePath } from 'next/cache';
import { success, z } from 'zod';

const createChangelogSchema = z.object({
  title: z.string().min(3, 'Title must be at least 3 characters').max(100),
  content: z.string().min(10, 'Content must be at least 10 characters'),
});

export async function createChangelogDraft(formData: FormData) {
  const supabase = await createClient()

  const {
    data: {user},
  } = await supabase.auth.getUser()
  if(!user) {
    return {
      success: false,
      message: 'You must login first'
    }
  }

  const parsed = createChangelogSchema.safeParse({
    title: formData.get('title'),
    content: formData.get('content'),
  });

  if (!parsed.success) {
    return {
      success: false,
      message: parsed.error.issues[0].message,
    };
  }

  const { data: workspace } = await supabase
  .from('workspaces')
  .select('id')
  .eq('owner_id', user.id)
  .limit(1)
  .single()

  if(!workspace) {
    return {
      success: false,
      message: "You don't have a workspace yet! Create it at /workspaces"
    }
  }

  const {error} = await supabase.from('changelogs').insert({
    workspace_id: workspace.id,
    title: parsed.data.title,
    content: parsed.data.content,
  })

  if (error) {
    return {
      success: false,
      message: `Failed to save: ${error.message}`
    }
  }

  revalidatePath('/changelog')

  return {
    success: true,
    message: `Changelog "${parsed.data.title}" saved to Supabase!`
  }
}
