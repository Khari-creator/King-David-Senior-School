"use client";

import { Loader2, RotateCcw, Upload } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

import type { SiteContentField } from "@/lib/site-content-shared";

type FieldWithValue = SiteContentField & { value: string };

const inputClass =
  "w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-900 outline-none focus:border-[var(--school-primary)]";

export default function SiteContentAdmin() {
  const [fields, setFields] = useState<FieldWithValue[]>([]);
  const [values, setValues] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState<string | null>(null);
  const [message, setMessage] = useState<{ type: "ok" | "error"; text: string } | null>(null);

  useEffect(() => {
    let active = true;

    fetch("/api/admin/site-content")
      .then(async (response) => {
        const data = (await response.json()) as { fields?: FieldWithValue[]; error?: string };

        if (!response.ok || !data.fields) {
          throw new Error(data.error ?? "Could not load content.");
        }

        if (active) {
          setFields(data.fields);
          setValues(Object.fromEntries(data.fields.map((field) => [field.path, field.value])));
        }
      })
      .catch((error: unknown) => {
        if (active) {
          setMessage({ type: "error", text: error instanceof Error ? error.message : "Could not load content." });
        }
      })
      .finally(() => active && setLoading(false));

    return () => {
      active = false;
    };
  }, []);

  const groups = useMemo(() => {
    const map = new Map<string, FieldWithValue[]>();

    for (const field of fields) {
      map.set(field.group, [...(map.get(field.group) ?? []), field]);
    }

    return [...map.entries()];
  }, [fields]);

  function setValue(path: string, value: string) {
    setValues((current) => ({ ...current, [path]: value }));
  }

  async function uploadImage(field: FieldWithValue, file: File) {
    setUploading(field.path);
    setMessage(null);

    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("title", field.label);

      const response = await fetch("/api/admin/upload?kind=site", { method: "POST", body: formData });
      const data = (await response.json()) as { url?: string; error?: string };

      if (!response.ok || !data.url) {
        throw new Error(data.error ?? "Upload failed.");
      }

      setValue(field.path, data.url);
      setMessage({ type: "ok", text: "Image uploaded. Click Save changes to apply it." });
    } catch (error) {
      setMessage({ type: "error", text: error instanceof Error ? error.message : "Upload failed." });
    } finally {
      setUploading(null);
    }
  }

  async function save() {
    setSaving(true);
    setMessage(null);

    try {
      const response = await fetch("/api/admin/site-content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ overrides: values })
      });
      const data = (await response.json()) as { error?: string };

      if (!response.ok) {
        throw new Error(data.error ?? "Could not save.");
      }

      setMessage({ type: "ok", text: "Changes saved. Refresh the public pages to see them." });
    } catch (error) {
      setMessage({ type: "error", text: error instanceof Error ? error.message : "Could not save." });
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <section className="shell section-space">
        <div className="flex items-center gap-3 text-slate-700">
          <Loader2 className="h-5 w-5 animate-spin" /> Loading content...
        </div>
      </section>
    );
  }

  return (
    <section className="shell section-space">
      <div className="sticky top-20 z-10 mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-3 shadow-panel">
        <p className={`text-sm ${message?.type === "error" ? "text-red-600" : "text-slate-600"}`}>
          {message?.text ?? "Edit any field, then save."}
        </p>
        <button
          type="button"
          onClick={save}
          disabled={saving}
          className="inline-flex items-center gap-2 rounded-full bg-[var(--school-primary)] px-5 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-white disabled:opacity-60"
        >
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
          Save changes
        </button>
      </div>

      <div className="space-y-8">
        {groups.map(([group, groupFields]) => (
          <article key={group} className="rounded-[1.9rem] border border-slate-200 bg-white p-6 shadow-panel sm:p-7">
            <h2 className="font-display text-2xl font-semibold text-slate-950">{group}</h2>
            <div className="mt-5 space-y-5">
              {groupFields.map((field) => {
                const value = values[field.path] ?? "";
                const changed = value !== field.base;

                return (
                  <div key={field.path}>
                    <div className="mb-1.5 flex items-center justify-between gap-3">
                      <label className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
                        {field.label}
                      </label>
                      {changed ? (
                        <button
                          type="button"
                          onClick={() => setValue(field.path, field.base)}
                          className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-slate-900"
                        >
                          <RotateCcw className="h-3 w-3" /> Reset
                        </button>
                      ) : null}
                    </div>

                    {field.kind === "image" ? (
                      <div className="flex flex-wrap items-center gap-4">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={value} alt={field.label} className="h-24 w-36 rounded-xl border border-slate-200 object-cover" />
                        <label className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-slate-700">
                          {uploading === field.path ? <Loader2 className="h-4 w-4 animate-spin" /> : <Upload className="h-4 w-4" />}
                          Replace image
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(event) => {
                              const file = event.target.files?.[0];

                              if (file) {
                                void uploadImage(field, file);
                              }

                              event.target.value = "";
                            }}
                          />
                        </label>
                      </div>
                    ) : field.kind === "longtext" ? (
                      <textarea
                        rows={4}
                        value={value}
                        onChange={(event) => setValue(field.path, event.target.value)}
                        className={inputClass}
                      />
                    ) : (
                      <input value={value} onChange={(event) => setValue(field.path, event.target.value)} className={inputClass} />
                    )}
                  </div>
                );
              })}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
