import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function DsaPage() {
  return (
    <main className="min-h-screen px-6 py-12">
      <div className="mx-auto w-full max-w-5xl space-y-8">
        <Card>
          <CardHeader className="text-center">
            <CardTitle className="text-4xl">DSA Track</CardTitle>
            <CardDescription>
              Practice core problem-solving patterns and build interview-ready algorithm skills.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex justify-center gap-3">
            <Button asChild>
              <Link href="/dsa/two-pointer">Open Two Pointer</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/">Back to Home</Link>
            </Button>
          </CardContent>
        </Card>

        <div className="grid gap-4 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Two Pointer</CardTitle>
              <CardDescription>
                Visual walkthroughs for opposite-end and fast/slow pointer problems.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild className="w-full">
                <Link href="/dsa/two-pointer">Start Learning</Link>
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>What&apos;s Next</CardTitle>
              <CardDescription>Recommended sequence after Two Pointer.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2 text-sm text-muted-foreground">
              <p>1. Sliding Window</p>
              <p>2. Binary Search</p>
              <p>3. Recursion & Backtracking</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  );
}
