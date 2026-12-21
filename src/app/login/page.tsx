import { LoginForm } from '@/features/auth/components/LoginForm';

export default function LoginPage() {
  return (
    <main className="mx-auto max-w-sm py-20 px-4">
      <h1 className="text-2xl font-bold mb-6">Sign in to Changelog Hub</h1>

      <LoginForm />
    </main>
  );
}
