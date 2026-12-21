'use server'

import { createClient } from "@/lib/supabase/server"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import z from "zod"

const createWorkspaceSchema = z.object({
    name: z.string().min(2, 'Workspace name must be at least 2 characters').max(50),
    slug: z
    .string()
    .min(2, 'Workspace slug must be at least 2 characters')
    .max(50)
    .regex(/^[a-z0-9-]+$/, 'Slug must be lowercase letters, numbers, and hyphens only'),
})

export async function createWorkspace(formData: FormData) {
    const supabase = await createClient()
    const {
        data : { user },
    } = await supabase.auth.getUser()

    if (!user) {
        return { error : 'You must login first'}
    }

    const parsed = createWorkspaceSchema.safeParse({
        name: formData.get('name'),
        slug: String(formData.get('slug') ?? '').toLowerCase().trim(),
    })

    if (!parsed.success) {
        return {error : parsed.error.issues[0].message}
    }

    const {error} = await supabase.from('workspaces').insert({
        name: parsed.data.name,
        slug: parsed.data.slug,
        owner_id: user.id,
    })

    if (error) {
        if (error.code === '23505') {
          return { error: 'This slug is already taken, please try another one.' };
        }
        return { error: error.message };
      }
    
      revalidatePath('/', 'layout');
      redirect('/changelog');
    
}
