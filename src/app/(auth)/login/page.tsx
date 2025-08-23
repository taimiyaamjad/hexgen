import AuthForm from "@/components/auth/auth-form";
import Link from 'next/link';
import { Orbit } from 'lucide-react';

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-secondary p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
            <Link href="/" className="flex items-center justify-center gap-2 mb-4">
                <Orbit className="h-10 w-10 text-primary" />
                <span className="text-3xl font-bold tracking-tighter text-white">Aura Nodes</span>
            </Link>
            <h1 className="text-2xl font-bold text-white">Welcome Back</h1>
            <p className="text-muted-foreground">Sign in to manage your servers.</p>
        </div>
        <AuthForm />
      </div>
    </div>
  );
}
