import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function JavaPage() {
  return (
    <main className="min-h-screen px-6 py-12">
      <div className="mx-auto w-full max-w-5xl space-y-8">
        <Card>
          <CardHeader className="text-center">
            <CardTitle className="text-4xl">Java Track</CardTitle>
            <CardDescription>
              Build strong Java fundamentals for coding interviews and backend development.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex justify-center">
            <Button asChild variant="outline">
              <Link href="/">Back to Home</Link>
            </Button>
          </CardContent>
        </Card>

        <div className="grid gap-4 md:grid-cols-3">
          <Card>
            <CardHeader>
              <CardTitle>Core Java</CardTitle>
              <CardDescription>Syntax, methods, arrays, and strings.</CardDescription>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              Daily drills focused on speed and correctness.
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>OOP & Collections</CardTitle>
              <CardDescription>Classes, interfaces, lists, maps, and sets.</CardDescription>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              Learn patterns used in real interview problems.
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Problem Solving</CardTitle>
              <CardDescription>Implement DSA patterns using Java.</CardDescription>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              Practice translating logic into clean, testable Java code.
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  );
}
