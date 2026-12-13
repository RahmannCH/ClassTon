import { useState } from "react";
import { createClass, createProfile, listClasses, setCurrent } from "../lib/storage";

export default function Onboarding({ onDone }: { onDone: () => void }) {
  const [role, setRole] = useState<"siswa" | "guru">("siswa");
  const [name, setName] = useState("");
  const [classCode, setClassCode] = useState("");
  const [className, setClassName] = useState("");
  const [err, setErr] = useState("");

  function submit() {
    if (!name.trim()) return setErr("Nama harus diisi.");
    if (role === "guru" && !className.trim()) return setErr("Nama kelas harus diisi.");
    const p = createProfile(name.trim(), role, role === "siswa" ? classCode.trim() : undefined);
    if (role === "guru") createClass(className.trim(), p.id);
    setCurrent(p.id);
    onDone();
  }

  return (
    <div className="grid-bg flex min-h-screen items-center justify-center p-5">
      <div className="glass w-full max-w-md rounded-2xl p-6">
        <h1 className="text-2xl font-bold">
          <span className="text-code">ClassTon</span>
        </h1>
        <p className="mt-1 text-sm text-mute">Pilih peranmu.</p>

        <div className="mt-5 grid grid-cols-2 gap-3">
          {(["siswa", "guru"] as const).map((r) => (
            <button
              key={r}
              onClick={() => setRole(r)}
              className={`rounded-xl border px-4 py-3 text-sm font-semibold transition ${
                role === r
                  ? "border-code bg-code/15 text-code glow-code"
                  : "border-white/15 text-mute hover:border-white/30"
              }`}
            >
              {r === "siswa" ? "🎓 Siswa" : "👩‍🏫 Guru"}
            </button>
          ))}
        </div>

        <label className="mt-5 block text-sm text-mute">Nama</label>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="mis. Budi"
          className="mt-1 w-full rounded-lg border border-white/15 bg-black/20 px-3 py-2 outline-none focus:border-code"
        />

        {role === "siswa" ? (
          <>
            <label className="mt-4 block text-sm text-mute">Kode kelas (opsional)</label>
            <input
              value={classCode}
              onChange={(e) => setClassCode(e.target.value)}
              placeholder="mis. ABC12"
              className="mt-1 w-full rounded-lg border border-white/15 bg-black/20 px-3 py-2 font-mono outline-none focus:border-code"
            />
          </>
        ) : (
          <>
            <label className="mt-4 block text-sm text-mute">Nama kelas</label>
            <input
              value={className}
              onChange={(e) => setClassName(e.target.value)}
              placeholder="mis. 7A"
              className="mt-1 w-full rounded-lg border border-white/15 bg-black/20 px-3 py-2 outline-none focus:border-code"
            />
          </>
        )}

        {err && <p className="mt-3 text-sm text-red-400">{err}</p>}

        <button
          onClick={submit}
          className="mt-6 w-full rounded-xl bg-code py-3 font-semibold text-void glow-code hover:brightness-110 transition"
        >
          Lanjut
        </button>
        {role === "siswa" && listClasses().length > 0 && (
          <div className="mt-4 rounded-lg bg-white/5 p-3">
            <p className="text-xs text-mute">Kelas tersedia di perangkat ini:</p>
            <p className="mt-1 font-mono text-xs text-run">{listClasses().map((c) => c.code).join(", ")}</p>
          </div>
        )}
      </div>
    </div>
  );
}
