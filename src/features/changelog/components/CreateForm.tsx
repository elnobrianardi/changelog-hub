'use client'

import { useState } from "react"
import { createChangelogDraft } from "../actions"

export function CreateChangelogForm() {
    const [status, setStatus] = useState<string>('')

    // Controlled state untuk form utama (agar bisa di auto fill)
    const [title, setTitle] = useState<string>('')
    const [content, setContent] = useState<string>('')
    const [tags, setTags] = useState<string[]>([])

    // State khusus fitur AI
    const [rawCommits, setRawCommits] = useState<string>('')
    const [isGenerating, setIsGenerating] = useState<boolean>(false)
    const [aiError, setAiError] = useState<string>('')

    async function handleAutoFill() {
        if(rawCommits.trim().length < 5) {
            setAiError('Minimal 5 charactes in the commit')
            return
        }

        setIsGenerating(true)
        setAiError('')
        setStatus('')

        try {
            const res = await fetch('/api/ai/generate-changelog', {
                method: "POST",
                headers: { "Content-Type": "application/json"},
                body: JSON.stringify({commits: rawCommits})
            })

            const data = await res.json()

            if (!res.ok) {
                setAiError (
                    typeof data.error === 'string'
                    ? data.error
                    : "Failed to generate with AI. Try again."
                )
                return
            }

            setTitle(data.title ?? '')
            setContent(data.summary ?? '')
            setTags(Array.isArray(data.tags) ? data.tags : [])
        } catch {
            setAiError("There's something wrong with the network")
        } finally {
            setIsGenerating(false)
        }
    }

    async function handleSubmit(formData:FormData) {
        const result = await createChangelogDraft(formData)
        setStatus(result.message)
    }

    return (
        <form action={handleSubmit} className="space-y-4 max-w-md">
            {/* AI auto fill field */}
            <div className="border border-gray-200 bg-gray-50 rounded p-3 space-y-2">
                <label className="block text-sm font-medium text-gray-700">
                    Raw Commit Notes (Auto-Fill with AI)
                </label>
                <textarea
                    value={rawCommits}
                    onChange={(e) => setRawCommits(e.target.value)}
                    placeholder={"feat: add csv export\nfix:resolve timeout on large tables"}
                    rows={3}
                    className="border border-gray-300 bg-white rounded p-2 w-full text-sm"
                />
                <button
                    type="button"
                    onClick={handleAutoFill}
                    disabled={isGenerating}
                    className="bg-blue-600 text-white px-3 py-1.5 rounded text-sm cursor-pointer disabled:opaacity-50"
                >
                    {isGenerating ? 'Generating...' : 'Auto-Fill with AI'}
                </button>
                {aiError && <p className="text-xs text-red-600">{aiError}</p>}
            </div>
            <input
                name="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Release title (ex: v1.2 AI Feature)"
                className="border border-gray-300 rounded p-2 w-full"
                required
            />
            <textarea
                name="content"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Fill release notes here..."
                className="border border-gray-300 rounded p-2 w-full"
                required
            />

            {/* Preview tags hasil AI (opsional) */}
            {tags.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                    {tags.map((tag) => (
                        <span
                            key={tag}
                            className="text-xs bg-gray-200 text-gray-700 px-2 py-0.5 rounded-full"
                        >
                            {tag}
                        </span>
                    ))}
                </div>
            )}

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
