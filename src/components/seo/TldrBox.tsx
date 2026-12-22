interface TldrBoxProps {
    summary: string;
    label?: string;
}

export function TldrBox({
    summary,
    label = "TL;DR",
} : TldrBoxProps) {
    if (!summary.trim()) return null

    return (
        <aside
            aria-label={label}
            className= "rounded-lg border border-blue-200 bg-blue-50/60 p-4"
        >
            <p className="text-xs font-semibold uppercase tracking-wide text-blue-700">
                {label}
            </p>
            <p className="mt-1 text-sm leading-relaxed text-gray-800">
                {summary}                
            </p>
        </aside>
    )
}