'use client'

import { useState, type SubmitEvent } from "react"

type Source = {
    id: string
    title: string
    similarity: number
}

export function AskChangelog() {
    const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [sources, setSources] = useState<Source[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleAsk(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault()
    if (question.trim().length < 3) {
        setError('Question minimum 3 characters')
        return
    }

    setIsLoading(true)
    setError('')
    setAnswer('')
    setSources([])

    try {
        const res = await fetch('/api/ai/ask', {
            method: "POST",
            headers: {"Content-type": "application/json"},
            body: JSON.stringify({question})
        })

        const data = await res.json()

        if (!res.ok){
            setError(data.error || "Failed to fetch answer")
            return
        }

        setAnswer(data.answer ?? '')
        setSources(Array.isArray(data.sources) ? data.sources : [])
    } catch {
        setError("There's error in the network")
    } finally {
        setIsLoading(false)
    }
  }

  return (
    <div className="max-w-md space-y-3 border border-gray-200 rounded p-4">
        <h2 className="font-medium text-sm text-gray-800">
            Ask Changelog
        </h2>

        <form onSubmit={handleAsk} className="flex gap-2">
            <input 
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="Ask about feature or update..."
                className="border border-gray-300 rounded px-3 py-1.5 text-sm flex-1" 
            />
            <button
                type="submit"
                disabled={isLoading}
                className="bg-black text-white px-3 py-1.5 rounded text-sm cursor-pointer disabled:opacity-50"
            >
                {isLoading ? 'Searching...': 'Ask'}
            </button>
        </form>

        {error && <p className="text-xs text-red-600">{error}</p>}

        {answer && (
            <div className="bg-gray-50 border border-gray-200 rounded p-3 space-y-2 text-sm">
                <p className="text-gray-800">{answer}</p>

                {sources.length > 0 && (
                    <div className="pt-2 border-t border-gray-200">
                        <p className="text-xs text-gray-500 mb-1">
                            Sources:
                        </p>
                        <ul className="space-y-1">
                            {sources.map((src) => (
                                <li key={src.id} className="text-xs text-gray-600 flex justify-between">
                                    <span>{src.title}</span>
                                    <span className="text-gray-400">{Math.round(src.similarity * 100)}%</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}
            </div>
        )}
    </div>
  )
}