'use server'

import { createClient } from "@/lib/supabase/server"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import { parse } from "path"
import z from "zod"

const authSchema = z.object({
    email: z.string().email("Email format not valid"),
    password: z.string().min(6, "Password must be at least 6 characters long"),
})

export async function login(formData: FormData){
    const parsed = authSchema.safeParse({
        email: formData.get('email'),
        password: formData.get('password'),
    })
    if (!parsed.success) {
        return {error: parsed.error.issues[0].message}
    }
    const supabase = await createClient()
    const { error } = await supabase.auth.signInWithPassword(parsed.data)

    if (error) {
        return {error: error.message}
    }
    revalidatePath('/', 'layout')
    redirect('/changelog')
}

export async function signup(formData: FormData) {
    const parsed = authSchema.safeParse({
      email: formData.get('email'),
      password: formData.get('password'),
    });
  
    if (!parsed.success) {
      return { error: parsed.error.issues[0].message };
    }
  
    const supabase = await createClient();
    const { error } = await supabase.auth.signUp(parsed.data);
  
    if (error) {
      return { error: error.message };
    }
  
    revalidatePath('/', 'layout');
    redirect('/changelog');
  }
  
  export async function logout() {
    const supabase = await createClient();
    await supabase.auth.signOut();
  
    revalidatePath('/', 'layout');
    redirect('/login');
  }

