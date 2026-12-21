import { CreateWorkspaceForm } from '@/features/workspaces/components/CreateWorkspaceForm';

export default function WorkspacesPage() {
  return (
    <main className="mx-auto max-w-md py-16 px-4">
      <h1 className="text-2xl font-bold mb-2">Create Your First Workspace</h1>
      <p className="text-sm text-gray-500 mb-6">
        All of your changelogs will be stored inside this workspace.
      </p>

      <CreateWorkspaceForm />
    </main>
  );
}
