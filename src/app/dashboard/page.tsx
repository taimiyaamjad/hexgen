"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/use-auth";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import PersonalizedTips from "@/components/dashboard/personalized-tips";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Gem, Server, Shield, Zap } from "lucide-react";

export default function DashboardPage() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login");
    }
  }, [user, loading, router]);

  if (loading || !user) {
    return (
        <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-1 container mx-auto max-w-7xl px-4 py-8">
                <Skeleton className="h-8 w-64 mb-8" />
                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                    <Card><CardHeader><Skeleton className="h-6 w-40" /></CardHeader><CardContent><Skeleton className="h-4 w-full" /><Skeleton className="h-4 w-3/4 mt-2" /></CardContent></Card>
                    <Card><CardHeader><Skeleton className="h-6 w-40" /></CardHeader><CardContent><Skeleton className="h-4 w-full" /><Skeleton className="h-4 w-3/4 mt-2" /></CardContent></Card>
                    <Card><CardHeader><Skeleton className="h-6 w-40" /></CardHeader><CardContent><Skeleton className="h-4 w-full" /><Skeleton className="h-4 w-3/4 mt-2" /></CardContent></Card>
                </div>
            </main>
            <Footer />
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-secondary">
      <Header />
      <main className="flex-1">
        <div className="py-12 bg-background">
          <div className="container mx-auto max-w-7xl px-4">
            <h1 className="text-4xl font-bold text-white">
              Welcome back, {user.displayName || user.email}!
            </h1>
            <p className="text-muted-foreground mt-2">Here's an overview of your account.</p>
          </div>
        </div>

        <div className="container mx-auto max-w-7xl px-4 py-8">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 mb-8">
            <Card className="bg-background border-border/60">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">Active Servers</CardTitle>
                    <Server className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold text-white">0</div>
                    <p className="text-xs text-muted-foreground">You don't have any active servers yet.</p>
                </CardContent>
            </Card>
             <Card className="bg-background border-border/60">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">Account Status</CardTitle>
                    <Shield className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold text-green-400">Verified</div>
                    <p className="text-xs text-muted-foreground">Your account is secure.</p>
                </CardContent>
            </Card>
             <Card className="bg-background border-border/60">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">Account Credit</CardTitle>
                    <Gem className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold text-white">$0.00</div>
                    <p className="text-xs text-muted-foreground">Add funds to your account.</p>
                </CardContent>
            </Card>
          </div>

          <PersonalizedTips />
        </div>
      </main>
      <Footer />
    </div>
  );
}
