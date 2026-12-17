'use client'

import { useState } from "react"
import { createChangelogDraft } from "../actions"

export function CreateChangelogForm() {
    const [status, setStatus] = useState<string>('')

    async function handleSubmit(formData:FormData) {
        const result = await createChangelogDraft(formData)
        setStatus(result.message)
    }

    return (
        <form action={handleSubmit} className="space-y-4 max-w-md">
            <input
                name="title"
                placeholder="Release title (ex: v1.2 AI Feature)"
                className="border border-gray-300 rounded p-2 w-full"
                required
            />
            <textarea
                name="content"
                placeholder="Fill release notes here..."
                className="border border-gray-300 rounded p-2 w-full"
                required
            />
            <button
                type="submit"
                className="bg-black text-white px-4 py-2 rounded cursor-pointer"
            >
                Save Draft    
            </button>
            {status && <p className="text-green-600">{status}</p>}
        </form>
    )
}
