"use client";

import { useState, useEffect } from "react";
import { personalizedServerTips, PersonalizedServerTipsOutput } from "@/ai/flows/personalized-server-tips";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Skeleton } from "@/components/ui/skeleton";
import { Lightbulb, Terminal, AlertTriangle } from "lucide-react";

export default function PersonalizedTips() {
  const [tips, setTips] = useState<PersonalizedServerTipsOutput | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchTips = async () => {
      try {
        setLoading(true);
        // In a real application, userBehavior would be dynamically determined.
        const userBehavior = "User clicked on the 'VPS Hosting' and 'High RAM Plans' sections before logging in.";
        const result = await personalizedServerTips({ userBehavior });
        setTips(result);
      } catch (e) {
        setError("Failed to load personalized tips. Please try again later.");
        console.error(e);
      } finally {
        setLoading(false);
      }
    };

    fetchTips();
  }, []);

  return (
    <Card className="bg-background border-primary/20 shadow-lg shadow-primary/10">
      <CardHeader>
        <div className="flex items-center gap-3">
            <Lightbulb className="w-6 h-6 text-primary" />
            <div>
                <CardTitle className="text-white">Personalized Server Tips</CardTitle>
                <CardDescription>AI-powered suggestions to get you started.</CardDescription>
            </div>
        </div>
      </CardHeader>
      <CardContent>
        {loading && (
          <div className="space-y-4">
            <div className="flex items-center space-x-4">
                <Skeleton className="h-5 w-5 rounded-full" />
                <Skeleton className="h-4 w-[250px]" />
            </div>
            <div className="flex items-center space-x-4">
                <Skeleton className="h-5 w-5 rounded-full" />
                <Skeleton className="h-4 w-[200px]" />
            </div>
             <div className="flex items-center space-x-4">
                <Skeleton className="h-5 w-5 rounded-full" />
                <Skeleton className="h-4 w-[300px]" />
            </div>
          </div>
        )}
        {error && (
            <Alert variant="destructive">
                <AlertTriangle className="h-4 w-4" />
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
            </Alert>
        )}
        {tips && (
          <ul className="space-y-3">
            {tips.tips.map((tip, index) => (
              <li key={index} className="flex items-start gap-3">
                <Terminal className="w-5 h-5 text-accent flex-shrink-0 mt-1" />
                <span className="text-muted-foreground">{tip}</span>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
