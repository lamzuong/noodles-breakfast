"use client";

import { useRef, useState, useTransition } from "react";
import type { AboutPage, AboutValue } from "@noodles/shared";
import {
  saveAboutAction,
  uploadImageAction,
} from "@/app/dashboard/actions";

export function AboutForm({ about }: { about: AboutPage }) {
  const [values, setValues] = useState<AboutPage>(about);
  const [isPending, startTransition] = useTransition();
  const [message, setMessage] = useState<string | null>(null);

  function update<K extends keyof AboutPage>(key: K, v: AboutPage[K]) {
    setValues((prev) => ({ ...prev, [key]: v }));
  }

  function updateParagraph(lang: "Vi" | "En", i: number, v: string) {
    const key = `paragraphs${lang}` as const;
    const arr = [...values[key]];
    arr[i] = v;
    update(key, arr);
  }

  function addParagraph() {
    update("paragraphsVi", [...values.paragraphsVi, ""]);
    update("paragraphsEn", [...values.paragraphsEn, ""]);
  }

  function removeParagraph(i: number) {
    update(
      "paragraphsVi",
      values.paragraphsVi.filter((_, idx) => idx !== i),
    );
    update(
      "paragraphsEn",
      values.paragraphsEn.filter((_, idx) => idx !== i),
    );
  }

  function updateValue(i: number, key: keyof AboutValue, v: string) {
    const arr = values.values.map((val, idx) =>
      idx === i ? { ...val, [key]: v } : val,
    );
    update("values", arr);
  }

  function addValue() {
    update("values", [
      ...values.values,
      { icon: "✨", titleVi: "", titleEn: "", bodyVi: "", bodyEn: "" },
    ]);
  }

  function removeValue(i: number) {
    update(
      "values",
      values.values.filter((_, idx) => idx !== i),
    );
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setMessage(null);
    startTransition(async () => {
      try {
        await saveAboutAction(values);
        setMessage("Đã lưu ✓");
      } catch {
        setMessage("Lưu thất bại. Thử lại.");
      }
    });
  }

  // Normalize: paragraphs arrays should stay same length
  const maxParagraphs = Math.max(
    values.paragraphsVi.length,
    values.paragraphsEn.length,
  );

  return (
    <form onSubmit={onSubmit} className="space-y-8">
      {/* Hero image */}
      <Section title="Hình ảnh chính">
        <HeroImageBlock
          url={values.heroImageUrl}
          onChange={(v) => update("heroImageUrl", v)}
        />
      </Section>

      {/* Heading + subtitle */}
      <Section title="Tiêu đề">
        <div className="grid gap-5 md:grid-cols-2">
          <Field
            label="Tiêu đề phụ (Tiếng Việt)"
            value={values.subtitleVi}
            onChange={(v) => update("subtitleVi", v)}
            placeholder="VD: Câu chuyện của chúng tôi"
          />
          <Field
            label="Subtitle (English)"
            value={values.subtitleEn}
            onChange={(v) => update("subtitleEn", v)}
            placeholder="E.g. Our story"
          />
          <Field
            label="Tiêu đề chính (Tiếng Việt)"
            value={values.headingVi}
            onChange={(v) => update("headingVi", v)}
            placeholder="VD: Về Noodles Breakfast"
          />
          <Field
            label="Heading (English)"
            value={values.headingEn}
            onChange={(v) => update("headingEn", v)}
            placeholder="E.g. About Noodles Breakfast"
          />
        </div>
      </Section>

      {/* Paragraphs */}
      <Section
        title="Đoạn văn"
        action={
          <button
            type="button"
            onClick={addParagraph}
            className="rounded-lg border border-[color:var(--color-border)] bg-white px-3 py-1.5 text-xs font-semibold text-dark hover:bg-cream"
          >
            + Thêm đoạn
          </button>
        }
      >
        {maxParagraphs === 0 ? (
          <p className="text-sm text-muted">
            Chưa có đoạn nào. Nhấn "+ Thêm đoạn" để bắt đầu.
          </p>
        ) : (
          <div className="space-y-4">
            {Array.from({ length: maxParagraphs }).map((_, i) => (
              <div
                key={i}
                className="grid gap-3 rounded-xl border border-[color:var(--color-border)] bg-cream/40 p-4 md:grid-cols-2"
              >
                <TextArea
                  label={`Đoạn ${i + 1} (Tiếng Việt)`}
                  value={values.paragraphsVi[i] ?? ""}
                  onChange={(v) => updateParagraph("Vi", i, v)}
                  rows={3}
                />
                <TextArea
                  label={`Paragraph ${i + 1} (English)`}
                  value={values.paragraphsEn[i] ?? ""}
                  onChange={(v) => updateParagraph("En", i, v)}
                  rows={3}
                />
                <button
                  type="button"
                  onClick={() => removeParagraph(i)}
                  className="md:col-span-2 justify-self-start text-xs font-semibold text-red hover:underline"
                >
                  🗑 Xóa đoạn
                </button>
              </div>
            ))}
          </div>
        )}
      </Section>

      {/* Values heading */}
      <Section title="Giá trị cốt lõi — Tiêu đề">
        <div className="grid gap-5 md:grid-cols-2">
          <Field
            label="Tiêu đề (Tiếng Việt)"
            value={values.valuesHeadingVi}
            onChange={(v) => update("valuesHeadingVi", v)}
            placeholder="VD: Điều làm chúng tôi khác biệt"
          />
          <Field
            label="Heading (English)"
            value={values.valuesHeadingEn}
            onChange={(v) => update("valuesHeadingEn", v)}
            placeholder="E.g. What makes us different"
          />
        </div>
      </Section>

      {/* Values list */}
      <Section
        title="Giá trị cốt lõi — Danh sách"
        action={
          <button
            type="button"
            onClick={addValue}
            className="rounded-lg border border-[color:var(--color-border)] bg-white px-3 py-1.5 text-xs font-semibold text-dark hover:bg-cream"
          >
            + Thêm giá trị
          </button>
        }
      >
        {values.values.length === 0 ? (
          <p className="text-sm text-muted">
            Chưa có giá trị nào. Nhấn "+ Thêm giá trị" để bắt đầu.
          </p>
        ) : (
          <div className="space-y-4">
            {values.values.map((v, i) => (
              <div
                key={i}
                className="grid gap-3 rounded-xl border border-[color:var(--color-border)] bg-cream/40 p-4 md:grid-cols-[120px_1fr_1fr]"
              >
                <Field
                  label="Icon (emoji)"
                  value={v.icon}
                  onChange={(val) => updateValue(i, "icon", val)}
                  placeholder="🍜"
                />
                <Field
                  label="Tiêu đề (Tiếng Việt)"
                  value={v.titleVi}
                  onChange={(val) => updateValue(i, "titleVi", val)}
                />
                <Field
                  label="Title (English)"
                  value={v.titleEn}
                  onChange={(val) => updateValue(i, "titleEn", val)}
                />
                <div />
                <TextArea
                  label="Nội dung (Tiếng Việt)"
                  value={v.bodyVi}
                  onChange={(val) => updateValue(i, "bodyVi", val)}
                  rows={2}
                />
                <TextArea
                  label="Body (English)"
                  value={v.bodyEn}
                  onChange={(val) => updateValue(i, "bodyEn", val)}
                  rows={2}
                />
                <button
                  type="button"
                  onClick={() => removeValue(i)}
                  className="md:col-span-3 justify-self-start text-xs font-semibold text-red hover:underline"
                >
                  🗑 Xóa giá trị
                </button>
              </div>
            ))}
          </div>
        )}
      </Section>

      {/* Submit */}
      <div className="sticky bottom-4 flex items-center justify-end gap-4 rounded-2xl bg-surface px-6 py-4 shadow-md ring-1 ring-black/5">
        {message && <span className="text-sm text-muted">{message}</span>}
        <button
          type="submit"
          disabled={isPending}
          className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-emerald-700 disabled:opacity-60"
        >
          {isPending ? "Đang lưu..." : "💾 Lưu thay đổi"}
        </button>
      </div>
    </form>
  );
}

function Section({
  title,
  action,
  children,
}: {
  title: string;
  action?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-2xl bg-surface p-6 ring-1 ring-black/5">
      <div className="flex items-center justify-between">
        <h2 className="font-serif text-lg font-bold text-dark">{title}</h2>
        {action}
      </div>
      <div className="mt-4">{children}</div>
    </section>
  );
}

function Field({
  label,
  value,
  onChange,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
}) {
  return (
    <label className="block text-sm">
      <span className="font-semibold text-dark">{label}</span>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="mt-2 w-full rounded-lg border border-[color:var(--color-border)] bg-input px-4 py-2.5 text-sm text-dark outline-none focus:border-red focus:bg-white"
      />
    </label>
  );
}

function TextArea({
  label,
  value,
  onChange,
  rows = 3,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  rows?: number;
}) {
  return (
    <label className="block text-sm">
      <span className="font-semibold text-dark">{label}</span>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={rows}
        className="mt-2 w-full rounded-lg border border-[color:var(--color-border)] bg-input px-4 py-2.5 text-sm text-dark outline-none focus:border-red focus:bg-white"
      />
    </label>
  );
}

function HeroImageBlock({
  url,
  onChange,
}: {
  url: string;
  onChange: (v: string) => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleFile(file: File) {
    setError(null);
    if (!file.type.startsWith("image/")) {
      setError("Vui lòng chọn tệp hình ảnh.");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setError("Tệp vượt quá 5 MB.");
      return;
    }
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const { url: uploaded } = await uploadImageAction(fd);
      onChange(uploaded);
    } catch (e) {
      setError(e instanceof Error ? e.message : "upload_failed");
    } finally {
      setUploading(false);
    }
  }

  return (
    <div>
      <div
        onClick={() => inputRef.current?.click()}
        className="cursor-pointer rounded-xl border-2 border-dashed border-[color:var(--color-border)] bg-white p-4 transition-colors hover:border-red/60"
      >
        {uploading ? (
          <div className="flex h-48 flex-col items-center justify-center text-sm text-muted">
            <span className="text-3xl">⏳</span>
            <p className="mt-2">Đang tải lên S3...</p>
          </div>
        ) : url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={url}
            alt=""
            className="h-48 w-full rounded-lg object-cover"
          />
        ) : (
          <div className="flex h-48 flex-col items-center justify-center text-sm text-muted">
            <span className="text-3xl">☁️</span>
            <p className="mt-2 font-semibold text-dark">Chọn hình ảnh</p>
          </div>
        )}
      </div>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) handleFile(f);
          e.target.value = "";
        }}
      />
      <input
        type="url"
        value={url}
        onChange={(e) => onChange(e.target.value)}
        placeholder="https://..."
        className="mt-3 w-full rounded-lg border border-[color:var(--color-border)] bg-input px-4 py-2.5 text-sm outline-none focus:border-red focus:bg-white"
      />
      {error && (
        <p className="mt-2 rounded-md bg-red/10 px-3 py-2 text-xs text-red">
          {error}
        </p>
      )}
    </div>
  );
}
