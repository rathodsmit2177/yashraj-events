import Link from "next/link";
import { GiCrown } from "react-icons/gi";

export default function NotFound() {
  return (
    <main className="royal-pattern flex min-h-screen flex-col items-center justify-center p-6 text-center">
      <GiCrown className="h-14 w-14 text-gold-400" />
      <h1 className="mt-4 text-5xl font-bold text-cream">404</h1>
      <p className="mt-2 text-cream/75">This page isn&apos;t part of the celebration.</p>
      <Link href="/" className="btn-gold mt-8">Back to Home</Link>
    </main>
  );
}
