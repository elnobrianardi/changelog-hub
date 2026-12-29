import { AskChangelog } from "@/features/changelog/components/AskChangelog";
import { CreateChangelogForm } from "@/features/changelog/components/CreateForm";

export default function ChangelogPage() {
    return (
        <main className="p-8 space-y-6">
            <h1 className="text-2xl font-bold">Changelog Hub</h1>
            <CreateChangelogForm />
            <AskChangelog/>
        </main>
    )
}