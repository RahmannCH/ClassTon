import { useEffect, useRef, useState } from "react";
import { loadPy, runPython } from "../lib/pyodide";

type Props = { initialCode: string; stdin?: string[]; onRun?: (out: string, ok: boolean, code: string) => void };

export default function Runner({ initialCode, stdin, onRun }: Props) {
  const [code, setCode] = useState(initialCode);
  const [out, setOut] = useState("");
  const [ok, setOk] = useState<boolean | null>(null);
  const [busy, setBusy] = useState(false);
  const [ready, setReady] = useState(false);
  const [loadErr, setLoadErr] = useState("");
  const ta = useRef<HTMLTextAreaElement>(null);

  useEffect(() => setCode(initialCode), [initialCode]);

  useEffect(() => {
    loadPy()
      .then(() => setReady(true))
      .catch((e) => setLoadErr(String(e?.message ?? e)));
  }, []);

  async function run() {
    setBusy(true);
    setOut("");
    setOk(null);
    const r = await runPython(code, stdin ?? []);
    setOut(r.out || "(tidak ada output)");
    setOk(r.ok);
    setBusy(false);
    onRun?.(r.out, r.ok, code);
  }

  function onKey(e: React.KeyboardEvent) {
    if (e.key === "Tab") {
      e.preventDefault();
      const el = ta.current!;
      const s = el.selectionStart;
      setCode(code.slice(0, s) + "    " + code.slice(el.selectionEnd));
      requestAnimationFrame(() => el.setSelectionRange(s + 4, s + 4));
    }
  }

  return (
    <div className="grid gap-3 lg:grid-cols-2">
      <div className="glass rounded-xl overflow-hidden">
        <div className="flex items-center justify-between px-3 py-2 border-b border-white/10">
          <span className="text-xs font-mono text-mute">main.py</span>
          <button
            onClick={run}
            disabled={busy || !ready}
            className="rounded-md bg-run/15 text-run border border-run/40 px-3 py-1 text-xs font-mono hover:bg-run/25 disabled:opacity-40 transition"
          >
            {busy ? "menjalankan…" : ready ? "▶ Jalankan" : "memuat Python…"}
          </button>
        </div>
        <textarea
          ref={ta}
          value={code}
          onChange={(e) => setCode(e.target.value)}
          onKeyDown={onKey}
          spellCheck={false}
          className="h-56 w-full resize-y bg-transparent p-3 font-mono text-sm leading-relaxed outline-none"
        />
      </div>
      <div className="glass rounded-xl overflow-hidden">
        <div className="px-3 py-2 border-b border-white/10 text-xs font-mono text-mute">Output</div>
        <pre
          className={`h-56 overflow-auto p-3 font-mono text-sm whitespace-pre-wrap ${
            ok === false ? "text-red-400" : ok ? "text-run" : "text-ink"
          }`}
        >
          {loadErr || out || "Tekan Jalankan untuk melihat hasil."}
        </pre>
      </div>
    </div>
  );
}
