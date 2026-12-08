"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { GiCrown } from "react-icons/gi";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    setLoading(false);
    if (res.ok) {
      router.replace("/admin");
      router.refresh();
    } else {
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      setError(data.error || "Login failed");
    }
  }

  return (
    <main className="royal-pattern flex min-h-screen items-center justify-center p-4">
      <form onSubmit={onSubmit} className="w-full max-w-sm rounded-2xl bg-cream p-8 shadow-2xl">
        <div className="mb-6 text-center">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-gold-gradient text-2xl text-maroon-800">
            <GiCrown />
          </span>
          <h1 className="mt-3 text-2xl font-bold text-maroon-700">Yashraj Events</h1>
          <p className="text-sm text-maroon-900/60">Admin panel login</p>
        </div>
        <label className="label" htmlFor="email">Email</label>
        <input id="email" type="email" className="input" required value={email} onChange={(e) => setEmail(e.target.value)} />
        <label className="label mt-4" htmlFor="password">Password</label>
        <input id="password" type="password" className="input" required value={password} onChange={(e) => setPassword(e.target.value)} />
        {error && <p className="mt-3 text-sm text-red-700">{error}</p>}
        <button type="submit" className="btn-maroon mt-6 w-full" disabled={loading}>
          {loading ? "Signing in…" : "Sign in"}
        </button>
      </form>
    </main>
  );
}
