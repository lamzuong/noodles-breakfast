"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export function LoginForm() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ password }),
      });
      if (res.status === 401) {
        setError("Mật khẩu không đúng.");
        return;
      }
      if (!res.ok) {
        setError("Không thể đăng nhập. Kiểm tra máy chủ API.");
        return;
      }
      router.push("/");
      router.refresh();
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="mt-6 flex flex-col gap-4">
      <label className="block text-sm">
        <span className="font-semibold text-dark">Mật khẩu</span>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Nhập mật khẩu..."
          className="mt-2 w-full rounded-lg border border-[color:var(--color-border)] bg-input px-4 py-3 text-sm outline-none focus:border-red focus:bg-white"
          required
          autoFocus
        />
      </label>

      {error && (
        <p className="rounded-md bg-red/10 px-3 py-2 text-xs text-red">{error}</p>
      )}

      <button
        type="submit"
        disabled={loading || password.length === 0}
        className="mt-2 w-full rounded-lg bg-red px-6 py-3 font-semibold text-white transition-colors hover:bg-[color:var(--color-red-hover)] disabled:opacity-60"
      >
        {loading ? "Đang đăng nhập..." : "Đăng nhập"}
      </button>
    </form>
  );
}
