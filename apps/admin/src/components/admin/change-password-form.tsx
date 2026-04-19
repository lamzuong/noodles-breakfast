"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { changePasswordAction } from "@/app/dashboard/actions";

const ERRORS: Record<string, string> = {
  invalid_current_password: "Mật khẩu hiện tại không đúng.",
  password_too_short: "Mật khẩu mới phải có ít nhất 6 ký tự.",
  password_unchanged: "Mật khẩu mới phải khác mật khẩu hiện tại.",
  invalid_body: "Dữ liệu không hợp lệ.",
};

export function ChangePasswordForm() {
  const router = useRouter();
  const [current, setCurrent] = useState("");
  const [next, setNext] = useState("");
  const [confirm, setConfirm] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setMessage(null);
    setError(null);

    if (next.length < 6) {
      setError(ERRORS.password_too_short);
      return;
    }
    if (next !== confirm) {
      setError("Xác nhận mật khẩu không khớp.");
      return;
    }
    if (next === current) {
      setError(ERRORS.password_unchanged);
      return;
    }

    startTransition(async () => {
      const result = await changePasswordAction(current, next);
      if ("ok" in result) {
        setMessage("Đã đổi mật khẩu ✓ Hãy đăng nhập lại để tiếp tục.");
        setCurrent("");
        setNext("");
        setConfirm("");
        // Force logout so next request uses fresh token if backend rotated keys.
        setTimeout(async () => {
          await fetch("/api/auth/logout", { method: "POST" });
          router.push("/login");
          router.refresh();
        }, 1500);
      } else {
        setError(ERRORS[result.error] ?? `Lỗi: ${result.error}`);
      }
    });
  }

  return (
    <form
      onSubmit={onSubmit}
      className="max-w-xl rounded-2xl bg-surface p-8 ring-1 ring-black/5"
    >
      <Field
        label="Mật khẩu hiện tại"
        value={current}
        onChange={setCurrent}
        required
      />
      <Field
        label="Mật khẩu mới"
        value={next}
        onChange={setNext}
        required
        hint="Tối thiểu 6 ký tự."
      />
      <Field
        label="Xác nhận mật khẩu mới"
        value={confirm}
        onChange={setConfirm}
        required
      />

      {error && (
        <p className="mt-4 rounded-md bg-red/10 px-3 py-2 text-sm text-red">
          {error}
        </p>
      )}
      {message && (
        <p className="mt-4 rounded-md bg-emerald-100 px-3 py-2 text-sm text-emerald-800">
          {message}
        </p>
      )}

      <div className="mt-6 flex justify-end">
        <button
          type="submit"
          disabled={isPending}
          className="inline-flex items-center gap-2 rounded-lg bg-red px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[color:var(--color-red-hover)] disabled:opacity-60"
        >
          {isPending ? "Đang cập nhật..." : "💾 Đổi mật khẩu"}
        </button>
      </div>
    </form>
  );
}

function Field({
  label,
  value,
  onChange,
  required,
  hint,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  required?: boolean;
  hint?: string;
}) {
  return (
    <label className="mt-4 block text-sm first:mt-0">
      <span className="font-semibold text-dark">
        {label} {required && <span className="text-red">*</span>}
      </span>
      <input
        type="password"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        autoComplete="new-password"
        className="mt-2 w-full rounded-lg border border-[color:var(--color-border)] bg-input px-4 py-2.5 text-sm text-dark outline-none focus:border-red focus:bg-white"
      />
      {hint && <span className="mt-1 block text-xs text-muted">{hint}</span>}
    </label>
  );
}
