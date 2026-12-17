'use server'
export async function createChangelogDraft(formData: FormData) {
    const title = formData.get('title') as string;
    const content = formData.get('content') as string;

    console.log('[SERVER ACTION] Draft diterima:', { title, content });
    return { success : true, message : `Draft "${title}" berhasil dibuat` };
} 


