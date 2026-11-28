"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { LogoMark } from "@/components/Logo";
import { adminCopy } from "@/content/admin";
import { defaults, editableFields, type Row } from "./schema";
import { IconClose, IconCheck, IconArrow } from "@/components/Icons";

type CollectionKey =
  | "overview"
  | "messages"
  | "candidates"
  | "subscribers"
  | "case-studies"
  | "stats"
  | "testimonials";

const LISTS: CollectionKey[] = [
  "messages",
  "candidates",
  "subscribers",
  "case-studies",
  "stats",
  "testimonials",
];

const fmtDate = (v: unknown) => {
  if (!v) return "—";
  const d = new Date(String(v));
  return Number.isNaN(d.getTime())
    ? "—"
    : d.toLocaleString("en-US", {
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
};

const str = (v: unknown) => (v === null || v === undefined ? "" : String(v));

export function AdminDashboard({ email }: { email: string }) {
  const router = useRouter();
  const [tab, setTab] = useState<CollectionKey>("overview");
  const [data, setData] = useState<Partial<Record<CollectionKey, Row[]>>>({});
  const [loading, setLoading] = useState(false);
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<"newest" | "oldest" | "az">("newest");
  const [editing, setEditing] = useState<{ row: Row; isNew: boolean } | null>(
    null,
  );
  const [toast, setToast] = useState<{
    text: string;
    undo?: () => void;
  } | null>(null);
  const [error, setError] = useState("");

  const load = useCallback(async (key: CollectionKey) => {
    const res = await fetch(`/api/admin/${key}`, { cache: "no-store" });
    if (!res.ok) throw new Error("load failed");
    const json = (await res.json()) as { rows: Row[] };
    return json.rows ?? [];
  }, []);

  const loadAll = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const results = await Promise.all(LISTS.map((k) => load(k)));
      const next: Partial<Record<CollectionKey, Row[]>> = {};
      LISTS.forEach((k, i) => (next[k] = results[i]));
      setData(next);
    } catch {
      setError(
        "Couldn't reach the database. Check DATABASE_URL and that the schema has been pushed.",
      );
    } finally {
      setLoading(false);
    }
  }, [load]);

  useEffect(() => {
    void loadAll();
  }, [loadAll]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 6000);
    return () => clearTimeout(t);
  }, [toast]);

  async function signOut() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.refresh();
  }

  const rows = data[tab === "overview" ? "messages" : tab] ?? [];

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    let out = rows.filter(
      (r) => !q || JSON.stringify(r).toLowerCase().includes(q),
    );
    out = [...out].sort((a, b) => {
      if (sort === "az") {
        const av = str(a.title ?? a.name ?? a.label ?? a.email);
        const bv = str(b.title ?? b.name ?? b.label ?? b.email);
        return av.localeCompare(bv);
      }
      const ad = new Date(str(a.createdAt ?? a.updatedAt ?? 0)).getTime() || 0;
      const bd = new Date(str(b.createdAt ?? b.updatedAt ?? 0)).getTime() || 0;
      return sort === "newest" ? bd - ad : ad - bd;
    });
    return out;
  }, [rows, query, sort]);

  async function save(collection: CollectionKey, row: Row, isNew: boolean) {
    const url = isNew
      ? `/api/admin/${collection}`
      : `/api/admin/${collection}/${row.id}`;
    const res = await fetch(url, {
      method: isNew ? "POST" : "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(row),
    });
    const json = (await res.json()) as {
      ok?: boolean;
      message?: string;
      errors?: Record<string, string>;
    };
    if (!res.ok || !json.ok) {
      setError(
        json.message ??
          Object.values(json.errors ?? {})[0] ??
          "Save failed. Check required fields.",
      );
      return false;
    }
    setEditing(null);
    setData((prev) => ({ ...prev, [collection]: undefined }));
    const fresh = await load(collection);
    setData((prev) => ({ ...prev, [collection]: fresh }));
    setToast({ text: isNew ? "Created." : "Saved." });
    return true;
  }

  async function patchStatus(
    collection: CollectionKey,
    row: Row,
    patch: Record<string, unknown>,
  ) {
    setData((prev) => ({
      ...prev,
      [collection]: (prev[collection] ?? []).map((r) =>
        r.id === row.id ? { ...r, ...(patch as Row) } : r,
      ),
    }));
    await fetch(`/api/admin/${collection}/${row.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(patch),
    });
  }

  async function remove(collection: CollectionKey, row: Row) {
    const snapshot = data[collection] ?? [];
    setData((prev) => ({
      ...prev,
      [collection]: snapshot.filter((r) => r.id !== row.id),
    }));
    await fetch(`/api/admin/${collection}/${row.id}`, { method: "DELETE" });
    setToast({
      text: "Deleted.",
      undo: () => {
        setData((prev) => ({ ...prev, [collection]: snapshot }));
        void (async () => {
          await fetch(`/api/admin/${collection}`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(row),
          });
          const fresh = await load(collection);
          setData((prev) => ({ ...prev, [collection]: fresh }));
        })();
        setToast({ text: "Restored." });
      },
    });
  }

  const counts = {
    messages: data.messages?.length ?? 0,
    candidates: data.candidates?.length ?? 0,
    subscribers: data.subscribers?.length ?? 0,
    "case-studies": data["case-studies"]?.length ?? 0,
    stats: data.stats?.length ?? 0,
    testimonials: data.testimonials?.length ?? 0,
  };

  const editable = tab in editableFields;

  return (
    <div className="min-h-dvh bg-petri-950 text-paper">
      <div className="mx-auto flex max-w-[100rem] flex-col lg:flex-row">
        {/* Sidebar */}
        <aside className="border-b border-petri-800 lg:min-h-dvh lg:w-64 lg:shrink-0 lg:border-b-0 lg:border-r">
          <div className="flex items-center gap-3 px-5 py-5">
            <LogoMark className="h-9 w-9" />
            <div>
              <p className="font-display text-[0.98rem] font-bold leading-none">
                {adminCopy.title}
              </p>
              <p className="font-mono text-[0.58rem] uppercase tracking-[0.2em] text-petri-400">
                {adminCopy.subtitle}
              </p>
            </div>
          </div>
          <nav className="flex gap-1 overflow-x-auto px-3 pb-3 lg:flex-col lg:overflow-visible lg:px-3">
            {adminCopy.collections.map((c) => {
              const active = tab === c.key;
              const count = counts[c.key as keyof typeof counts];
              return (
                <button
                  key={c.key}
                  onClick={() => {
                    setTab(c.key as CollectionKey);
                    setQuery("");
                  }}
                  className={[
                    "flex shrink-0 items-center justify-between gap-3 rounded-xl px-4 py-2.5 text-left text-[0.88rem] font-medium transition-colors",
                    active
                      ? "bg-lime-acid text-ink"
                      : "text-petri-200/80 hover:bg-petri-900 hover:text-paper",
                  ].join(" ")}
                >
                  {c.label}
                  {c.key !== "overview" && (
                    <span
                      className={`rounded-full px-2 py-0.5 font-mono text-[0.62rem] ${active ? "bg-ink/12 text-ink" : "bg-petri-900 text-petri-300"}`}
                    >
                      {count}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
          <div className="hidden border-t border-petri-800 p-4 lg:block">
            <p className="truncate font-mono text-[0.66rem] text-petri-400">
              {email}
            </p>
            <button
              onClick={signOut}
              className="mt-3 w-full rounded-full border border-petri-700 px-4 py-2 text-[0.8rem] font-semibold text-petri-100 transition-colors hover:border-magenta-hot hover:text-magenta-hot"
            >
              Sign out
            </button>
          </div>
        </aside>

        {/* Main */}
        <div className="min-w-0 flex-1">
          <header className="sticky top-0 z-20 flex flex-wrap items-center gap-3 border-b border-petri-800 bg-petri-950/92 px-5 py-4 backdrop-blur-xl">
            <h1 className="mr-auto font-display text-xl font-bold capitalize">
              {tab === "overview" ? "Overview" : tab.replace("-", " ")}
            </h1>
            {tab !== "overview" && (
              <>
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search…"
                  aria-label="Search records"
                  className="w-40 rounded-full border border-petri-700 bg-petri-900/70 px-4 py-2 text-[0.84rem] outline-none transition-colors focus:border-lime-acid sm:w-56"
                />
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value as typeof sort)}
                  aria-label="Sort records"
                  className="rounded-full border border-petri-700 bg-petri-900/70 px-3 py-2 text-[0.82rem] outline-none focus:border-lime-acid"
                >
                  <option value="newest">Newest</option>
                  <option value="oldest">Oldest</option>
                  <option value="az">A–Z</option>
                </select>
              </>
            )}
            <button
              onClick={() => void loadAll()}
              className="rounded-full border border-petri-700 px-4 py-2 text-[0.8rem] font-semibold transition-colors hover:border-lime-acid hover:text-lime-acid"
            >
              {loading ? "Syncing…" : "Refresh"}
            </button>
            {editable && (
              <button
                onClick={() =>
                  setEditing({ row: { ...defaults[tab]! }, isNew: true })
                }
                className="rounded-full bg-lime-acid px-4 py-2 text-[0.8rem] font-bold text-ink transition-transform hover:-translate-y-0.5"
              >
                + New
              </button>
            )}
            <button
              onClick={signOut}
              className="rounded-full border border-petri-700 px-4 py-2 text-[0.8rem] font-semibold transition-colors hover:border-magenta-hot hover:text-magenta-hot lg:hidden"
            >
              Sign out
            </button>
          </header>

          <div className="px-5 py-6">
            {error && (
              <p
                role="alert"
                className="mb-5 flex items-start justify-between gap-4 rounded-xl border border-danger/40 bg-danger/10 px-4 py-3 text-[0.85rem] text-[#ffb3ad]"
              >
                {error}
                <button onClick={() => setError("")} aria-label="Dismiss error">
                  <IconClose className="h-4 w-4" />
                </button>
              </p>
            )}

            {tab === "overview" ? (
              <Overview counts={counts} data={data} onOpen={setTab} />
            ) : (
              <div className="overflow-hidden rounded-2xl border border-petri-800">
                {visible.length === 0 ? (
                  <p className="px-6 py-14 text-center text-[0.9rem] text-petri-300">
                    {loading
                      ? "Loading…"
                      : query
                        ? "Nothing matches that search."
                        : adminCopy.empty[tab]}
                  </p>
                ) : (
                  <ul className="divide-y divide-petri-800">
                    {visible.map((row) => (
                      <li
                        key={str(row.id)}
                        className="group flex flex-col gap-3 px-5 py-4 transition-colors hover:bg-petri-900/50 sm:flex-row sm:items-center"
                      >
                        <div className="min-w-0 flex-1">
                          <p className="truncate font-display text-[1rem] font-semibold text-paper">
                            {str(
                              row.title ??
                                row.name ??
                                row.label ??
                                row.email ??
                                "Untitled",
                            )}
                          </p>
                          <p className="mt-1 truncate text-[0.82rem] text-petri-300">
                            {tab === "case-studies"
                              ? `${str(row.tag)} · ${str(row.metric)} ${str(row.metricLabel)}`
                              : tab === "stats"
                                ? `${str(row.prefix)}${str(row.value)}${str(row.suffix)} — ${str(row.detail)}`
                                : tab === "testimonials"
                                  ? `${str(row.role)} · ${str(row.company)}`
                                  : tab === "candidates"
                                    ? `${str(row.email)} · ${str(row.expertise)}`
                                    : tab === "subscribers"
                                      ? `Source: ${str(row.source)}`
                                      : `${str(row.email)} · ${str(row.audience)}`}
                          </p>
                          <p className="mt-1.5 line-clamp-2 max-w-2xl text-[0.8rem] leading-relaxed text-petri-400">
                            {str(row.message ?? row.quote ?? row.problem ?? "")}
                          </p>
                        </div>

                        <div className="flex shrink-0 flex-wrap items-center gap-2">
                          <span className="font-mono text-[0.66rem] text-petri-500">
                            {fmtDate(row.createdAt ?? row.updatedAt)}
                          </span>

                          {(tab === "messages" || tab === "candidates") && (
                            <button
                              onClick={() =>
                                void patchStatus(tab, row, {
                                  status:
                                    str(row.status) === "new"
                                      ? "reviewed"
                                      : "new",
                                })
                              }
                              className={[
                                "rounded-full px-3 py-1 font-mono text-[0.62rem] uppercase tracking-[0.14em] transition-colors",
                                str(row.status) === "new"
                                  ? "bg-magenta-hot text-white"
                                  : "border border-petri-700 text-petri-300",
                              ].join(" ")}
                            >
                              {str(row.status) || "new"}
                            </button>
                          )}

                          {tab === "subscribers" && (
                            <button
                              onClick={() =>
                                void patchStatus(tab, row, {
                                  active: !row.active,
                                })
                              }
                              className={[
                                "rounded-full px-3 py-1 font-mono text-[0.62rem] uppercase tracking-[0.14em]",
                                row.active
                                  ? "bg-lime-acid text-ink"
                                  : "border border-petri-700 text-petri-400",
                              ].join(" ")}
                            >
                              {row.active ? "active" : "paused"}
                            </button>
                          )}

                          {editable && (
                            <>
                              {"published" in row && (
                                <button
                                  onClick={() =>
                                    void patchStatus(tab, row, {
                                      published: !row.published,
                                    })
                                  }
                                  className={[
                                    "rounded-full px-3 py-1 font-mono text-[0.62rem] uppercase tracking-[0.14em]",
                                    row.published
                                      ? "bg-lime-acid text-ink"
                                      : "border border-petri-700 text-petri-400",
                                  ].join(" ")}
                                >
                                  {row.published ? "live" : "draft"}
                                </button>
                              )}
                              <button
                                onClick={() => setEditing({ row, isNew: false })}
                                className="rounded-full border border-petri-700 px-3 py-1 text-[0.72rem] font-semibold transition-colors hover:border-lime-acid hover:text-lime-acid"
                              >
                                Edit
                              </button>
                            </>
                          )}

                          <button
                            onClick={() => void remove(tab, row)}
                            className="rounded-full border border-petri-700 px-3 py-1 text-[0.72rem] font-semibold text-petri-300 transition-colors hover:border-danger hover:text-danger"
                          >
                            Delete
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Editor drawer */}
      <AnimatePresence>
        {editing && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex justify-end bg-ink/70 backdrop-blur-sm"
            onClick={() => setEditing(null)}
          >
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 34 }}
              onClick={(e) => e.stopPropagation()}
              className="flex h-full w-full max-w-xl flex-col overflow-y-auto border-l border-petri-800 bg-petri-950 p-6"
            >
              <div className="flex items-center justify-between">
                <h2 className="font-display text-xl font-bold">
                  {editing.isNew ? "New record" : "Edit record"}
                </h2>
                <button
                  onClick={() => setEditing(null)}
                  aria-label="Close editor"
                  className="rounded-full border border-petri-700 p-2 transition-colors hover:border-magenta-hot hover:text-magenta-hot"
                >
                  <IconClose className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-6 grid gap-4">
                {editableFields[tab]?.map((f) => {
                  const value = editing.row[f.key];
                  const update = (v: string | number | boolean) =>
                    setEditing((prev) =>
                      prev ? { ...prev, row: { ...prev.row, [f.key]: v } } : prev,
                    );
                  return (
                    <div key={f.key}>
                      <label
                        htmlFor={`f-${f.key}`}
                        className="mb-1.5 block font-mono text-[0.62rem] uppercase tracking-[0.18em] text-petri-300"
                      >
                        {f.label}
                      </label>
                      {f.type === "textarea" ? (
                        <textarea
                          id={`f-${f.key}`}
                          value={str(value)}
                          onChange={(e) => update(e.target.value)}
                          rows={4}
                          className="w-full rounded-xl border border-petri-700 bg-petri-900/60 px-4 py-3 text-[0.9rem] outline-none focus:border-lime-acid"
                        />
                      ) : f.type === "boolean" ? (
                        <button
                          id={`f-${f.key}`}
                          onClick={() => update(!value)}
                          className={[
                            "inline-flex items-center gap-2 rounded-full px-4 py-2 text-[0.8rem] font-semibold",
                            value
                              ? "bg-lime-acid text-ink"
                              : "border border-petri-700 text-petri-300",
                          ].join(" ")}
                        >
                          <IconCheck className="h-4 w-4" />
                          {value ? "Published" : "Draft"}
                        </button>
                      ) : f.type === "select" ? (
                        <select
                          id={`f-${f.key}`}
                          value={str(value)}
                          onChange={(e) => update(e.target.value)}
                          className="w-full rounded-xl border border-petri-700 bg-petri-900/60 px-4 py-3 text-[0.9rem] outline-none focus:border-lime-acid"
                        >
                          {f.options?.map((o) => (
                            <option key={o} value={o}>
                              {o}
                            </option>
                          ))}
                        </select>
                      ) : (
                        <input
                          id={`f-${f.key}`}
                          type={f.type === "number" ? "number" : "text"}
                          value={str(value)}
                          onChange={(e) =>
                            update(
                              f.type === "number"
                                ? Number(e.target.value)
                                : e.target.value,
                            )
                          }
                          className="w-full rounded-xl border border-petri-700 bg-petri-900/60 px-4 py-3 text-[0.9rem] outline-none focus:border-lime-acid"
                        />
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="mt-8 flex gap-3">
                <button
                  onClick={() => void save(tab, editing.row, editing.isNew)}
                  className="inline-flex items-center gap-2 rounded-full bg-lime-acid px-6 py-3 text-[0.88rem] font-bold text-ink transition-transform hover:-translate-y-0.5"
                >
                  Save
                  <IconArrow className="h-4 w-4" />
                </button>
                <button
                  onClick={() => setEditing(null)}
                  className="rounded-full border border-petri-700 px-6 py-3 text-[0.88rem] font-semibold text-petri-200 transition-colors hover:border-petri-400"
                >
                  Cancel
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            role="status"
            className="fixed bottom-6 left-1/2 z-[60] flex -translate-x-1/2 items-center gap-4 rounded-full border border-petri-700 bg-petri-900 px-5 py-3 shadow-2xl"
          >
            <span className="text-[0.86rem] font-medium">{toast.text}</span>
            {toast.undo && (
              <button
                onClick={toast.undo}
                className="rounded-full bg-lime-acid px-3 py-1 text-[0.75rem] font-bold text-ink"
              >
                Undo
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Overview({
  counts,
  data,
  onOpen,
}: {
  counts: Record<string, number>;
  data: Partial<Record<CollectionKey, Row[]>>;
  onOpen: (k: CollectionKey) => void;
}) {
  const tiles = [
    { key: "messages", label: "Enquiries", accent: "#c8f531" },
    { key: "candidates", label: "Candidates", accent: "#ff2d7e" },
    { key: "subscribers", label: "Subscribers", accent: "#14d6f0" },
    { key: "case-studies", label: "Case studies", accent: "#ffb627" },
  ];
  const recent = (data.messages ?? []).slice(0, 5);

  return (
    <div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {tiles.map((t) => (
          <button
            key={t.key}
            onClick={() => onOpen(t.key as CollectionKey)}
            className="group rounded-2xl border border-petri-800 bg-petri-900/45 p-6 text-left transition-all hover:-translate-y-1 hover:border-petri-600"
          >
            <p
              className="font-display text-4xl font-bold"
              style={{ color: t.accent }}
            >
              {counts[t.key] ?? 0}
            </p>
            <p className="mt-2 text-[0.9rem] font-semibold">{t.label}</p>
            <p className="mt-1 font-mono text-[0.64rem] uppercase tracking-[0.16em] text-petri-400 transition-transform group-hover:translate-x-1">
              Open →
            </p>
          </button>
        ))}
      </div>

      <h2 className="mt-10 font-display text-lg font-bold">Latest enquiries</h2>
      <div className="mt-4 overflow-hidden rounded-2xl border border-petri-800">
        {recent.length === 0 ? (
          <p className="px-6 py-10 text-center text-[0.88rem] text-petri-300">
            Nothing yet — submit the contact form on the site to see it land
            here.
          </p>
        ) : (
          <ul className="divide-y divide-petri-800">
            {recent.map((r) => (
              <li key={str(r.id)} className="px-5 py-4">
                <p className="text-[0.92rem] font-semibold">
                  {str(r.name)}{" "}
                  <span className="font-mono text-[0.68rem] font-normal text-petri-400">
                    {str(r.email)}
                  </span>
                </p>
                <p className="mt-1 line-clamp-2 text-[0.84rem] text-petri-300">
                  {str(r.message)}
                </p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}