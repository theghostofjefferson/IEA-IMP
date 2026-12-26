import { useEffect, useMemo, useState } from "react";
import { RESTRICTIONS } from "@/config/restrictions";
import { contributors } from "@/data/contributors";
import { CUSTOM_NOTICES, type CustomNotice } from "@/data/notices";
import { adminSave, adminSignIn, remote, remoteConfigured } from "@/lib/remote";
import { bundledDataset } from "@/lib/data";
import { applySchoolEdits, METRIC_KEYS, type SchoolEdit } from "@/lib/schoolEdits";
import { SEO, applySeo } from "@/lib/seo";
import type { Metric } from "@/lib/types";

const TOKEN_KEY = "iea-admin-token";
type Tab = "switches" | "schools" | "members" | "notices";

const SWITCH_LABELS: Record<string, string> = {
  restrictedPhase: "Restricted phase (whole site)",
  attackMode: "Attack mode",
  hideSchoolNames: "Hide school names",
  hideAllMemberNames: "Hide all member names",
  hideLeadershipNames: "Hide founders' names",
  hideUnderReview: "Hide institutions under review",
  blurMemberPhotos: "Blur member photos",
};

const input = "w-full rounded border border-ink/25 bg-white px-2 py-1.5 text-sm text-ink";
const btn = "rounded bg-ink px-4 py-2 text-sm font-semibold text-ink-inverse disabled:opacity-50";

function readToken(): string {
  try {
    return sessionStorage.getItem(TOKEN_KEY) ?? "";
  } catch {
    return "";
  }
}

export function AdminPage() {
  useEffect(() => applySeo(SEO.admin), []);
  const [token, setToken] = useState(readToken);
  const [tab, setTab] = useState<Tab>("switches");
  const [msg, setMsg] = useState("");

  const save = async (key: string, value: unknown) => {
    setMsg("Saving…");
    try {
      await adminSave(token, key, value);
      setMsg("Saved. Reload the site to see it (visitors see it on their next page load).");
    } catch (e) {
      setMsg(`Not saved: ${e instanceof Error ? e.message : "unknown error"}. If your session expired, sign in again.`);
    }
  };

  if (!remoteConfigured) {
    return (
      <main className="mx-auto max-w-xl px-5 py-20">
        <h1 className="type-title">Admin</h1>
        <p className="mt-4">The backend is not connected. Add the Supabase URL and anon key in Vercel and redeploy.</p>
      </main>
    );
  }

  if (!token) return <Login onToken={(t) => { try { sessionStorage.setItem(TOKEN_KEY, t); } catch { /* ignore */ } setToken(t); }} />;

  return (
    <main className="mx-auto max-w-4xl px-5 py-12">
      <div className="flex items-center justify-between">
        <h1 className="type-title">IEA admin</h1>
        <button
          className="text-sm underline"
          onClick={() => { try { sessionStorage.removeItem(TOKEN_KEY); } catch { /* ignore */ } setToken(""); }}
        >
          Sign out
        </button>
      </div>
      <nav className="mt-6 flex flex-wrap gap-2">
        {(["switches", "schools", "members", "notices"] as Tab[]).map((t) => (
          <button
            key={t}
            onClick={() => { setTab(t); setMsg(""); }}
            className={`rounded border px-4 py-2 text-sm font-semibold capitalize ${tab === t ? "bg-ink text-ink-inverse" : "border-ink/25"}`}
          >
            {t}
          </button>
        ))}
      </nav>
      {msg && <p role="status" className="mt-4 rounded border border-ink/20 bg-ink/5 px-3 py-2 text-sm">{msg}</p>}
      <div className="mt-8">
        {tab === "switches" && <Switches save={save} />}
        {tab === "schools" && <Schools save={save} />}
        {tab === "members" && <Members save={save} />}
        {tab === "notices" && <Notices save={save} />}
      </div>
    </main>
  );
}

function Login({ onToken }: { onToken: (t: string) => void }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  return (
    <main className="mx-auto max-w-sm px-5 py-20">
      <h1 className="type-title">Admin sign-in</h1>
      <form
        className="mt-6 flex flex-col gap-3"
        onSubmit={async (e) => {
          e.preventDefault();
          setBusy(true);
          setErr("");
          try {
            onToken(await adminSignIn(email, password));
          } catch (x) {
            setErr(x instanceof Error ? x.message : "Sign-in failed.");
          } finally {
            setBusy(false);
          }
        }}
      >
        <input className={input} type="email" placeholder="Email" autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <input className={input} type="password" placeholder="Password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        <button className={btn} disabled={busy}>{busy ? "Signing in…" : "Sign in"}</button>
        {err && <p className="text-sm text-red-700">{err}</p>}
      </form>
    </main>
  );
}

type SaveFn = (key: string, value: unknown) => Promise<void>;

function Switches({ save }: { save: SaveFn }) {
  const [vals, setVals] = useState<Record<string, boolean>>({ ...RESTRICTIONS });
  return (
    <section>
      <ul className="flex flex-col gap-3">
        {Object.keys(RESTRICTIONS).map((k) => (
          <li key={k}>
            <label className="flex items-center gap-3">
              <input type="checkbox" checked={!!vals[k]} onChange={(e) => setVals({ ...vals, [k]: e.target.checked })} className="size-5" />
              <span>{SWITCH_LABELS[k] ?? k}</span>
            </label>
          </li>
        ))}
      </ul>
      <button className={`${btn} mt-6`} onClick={() => save("restrictions", vals)}>Save switches</button>
    </section>
  );
}

function Schools({ save }: { save: SaveFn }) {
  const stored = remote<SchoolEdit[]>("schools");
  const base = bundledDataset;
  const [edits, setEdits] = useState<Map<number, Metric>>(() => new Map((stored ?? []).map((e) => [e.id, e.metrics])));
  const [q, setQ] = useState("");

  const preview = useMemo(
    () => applySchoolEdits(base, [...edits].map(([id, metrics]) => ({ id, metrics }))),
    [base, edits],
  );
  const rows = preview.schools.filter((s) => s.name.toLowerCase().includes(q.toLowerCase()));

  const set = (id: number, key: keyof Metric, raw: string, current: Metric) => {
    const n = Number(raw);
    if (raw === "" || !Number.isFinite(n) || n < 0 || n > 100) return;
    setEdits(new Map(edits).set(id, { ...current, [key]: n }));
  };

  const submit = () => {
    const diffs: SchoolEdit[] = [];
    for (const [id, m] of edits) {
      const orig = base.schools.find((s) => s.id === id)?.metrics;
      if (orig && METRIC_KEYS.some(({ key }) => orig[key] !== m[key])) diffs.push({ id, metrics: m });
    }
    return save("schools", diffs);
  };

  return (
    <section>
      <p className="text-sm">Change the four scores; the overall score, band and rank are recalculated. Values 0–100.</p>
      <input className={`${input} mt-4`} placeholder="Find a school" value={q} onChange={(e) => setQ(e.target.value)} />
      <div className="mt-4 overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr><th className="py-2">#</th><th>School</th>{METRIC_KEYS.map((m) => <th key={m.key}>{m.label}</th>)}<th>Overall</th></tr>
          </thead>
          <tbody>
            {rows.map((s) => (
              <tr key={s.id} className="border-t border-ink/10">
                <td className="py-2 pr-2">{s.rank}</td>
                <td className="pr-3">{s.name}</td>
                {METRIC_KEYS.map(({ key }) => (
                  <td key={key} className="pr-2">
                    <input
                      className="w-20 rounded border border-ink/25 px-2 py-1"
                      type="number" min={0} max={100} step={0.1}
                      defaultValue={s.metrics[key]}
                      key={`${s.id}-${key}-${s.metrics[key]}`}
                      onBlur={(e) => set(s.id, key, e.target.value, s.metrics)}
                    />
                  </td>
                ))}
                <td className="font-semibold">{s.overall}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <button className={`${btn} mt-6`} onClick={submit}>Save scores</button>
    </section>
  );
}

function Members({ save }: { save: SaveFn }) {
  const [vals, setVals] = useState(() => Object.fromEntries(contributors.map((c) => [c.id, { name: c.name, role: c.role }])));
  return (
    <section>
      <div className="flex flex-col gap-3">
        {contributors.map((c) => (
          <div key={c.id} className="grid gap-2 sm:grid-cols-2">
            <input className={input} value={vals[c.id]?.name ?? ""} onChange={(e) => setVals({ ...vals, [c.id]: { ...vals[c.id]!, name: e.target.value } })} aria-label={`Name for ${c.id}`} />
            <input className={input} value={vals[c.id]?.role ?? ""} onChange={(e) => setVals({ ...vals, [c.id]: { ...vals[c.id]!, role: e.target.value } })} aria-label={`Role for ${c.id}`} />
          </div>
        ))}
      </div>
      <button className={`${btn} mt-6`} onClick={() => save("members", vals)}>Save members</button>
    </section>
  );
}

function Notices({ save }: { save: SaveFn }) {
  const [list, setList] = useState<CustomNotice[]>([...CUSTOM_NOTICES]);
  const [draft, setDraft] = useState({ kicker: "Notice", dateLabel: "", title: "", line: "", body: "" });

  const add = () => {
    if (!draft.title.trim() || !draft.body.trim()) return;
    const id = `${draft.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}-${Date.now().toString(36)}`;
    const next = [{ id, ...draft, line: draft.line || draft.title }, ...list];
    setList(next);
    setDraft({ kicker: "Notice", dateLabel: "", title: "", line: "", body: "" });
    void save("notices", next);
  };
  const remove = (id: string) => {
    const next = list.filter((n) => n.id !== id);
    setList(next);
    void save("notices", next);
  };

  return (
    <section>
      <div className="flex flex-col gap-3">
        <input className={input} placeholder="Label (e.g. Office of the Founder)" value={draft.kicker} onChange={(e) => setDraft({ ...draft, kicker: e.target.value })} />
        <input className={input} placeholder="Date (e.g. 27 Dec 2026)" value={draft.dateLabel} onChange={(e) => setDraft({ ...draft, dateLabel: e.target.value })} />
        <input className={input} placeholder="Title" value={draft.title} onChange={(e) => setDraft({ ...draft, title: e.target.value })} />
        <input className={input} placeholder="One-line summary (shown on the strip)" value={draft.line} onChange={(e) => setDraft({ ...draft, line: e.target.value })} />
        <textarea className={input} rows={8} placeholder="Notice text. Leave a blank line between paragraphs." value={draft.body} onChange={(e) => setDraft({ ...draft, body: e.target.value })} />
        <button className={btn} onClick={add}>Publish notice</button>
      </div>
      <h2 className="type-heading mt-10">Published from here</h2>
      {list.length === 0 && <p className="mt-2 text-sm">None yet.</p>}
      <ul className="mt-3 flex flex-col gap-2">
        {list.map((n) => (
          <li key={n.id} className="flex items-center justify-between gap-3 border-t border-ink/10 py-2 text-sm">
            <span>{n.title}</span>
            <button className="underline" onClick={() => remove(n.id)}>Remove</button>
          </li>
        ))}
      </ul>
    </section>
  );
}
