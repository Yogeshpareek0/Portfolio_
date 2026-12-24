import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden px-6">
      <div className="bg-grid pointer-events-none absolute inset-0" aria-hidden />
      <div className="relative text-center">
        <p className="font-mono text-sm text-accent">404 — Not found</p>
        <h1 className="mt-3 text-7xl font-bold tracking-tight sm:text-9xl">404</h1>
        <p className="mx-auto mt-4 max-w-md text-muted">
          This page doesn&apos;t exist or has moved. Let&apos;s get you back to the portfolio.
        </p>
        <Link href="/" className="btn-primary mt-8">
          <ArrowLeft className="h-4 w-4" aria-hidden /> Back to home
        </Link>
      </div>
    </main>
  );
}
