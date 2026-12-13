import { useState } from "react";
import { exportData, importData, levelOf, listClasses, listProfiles } from "../lib/storage";

export default function Guru() {
  const profiles = listProfiles();
  const classes = listClasses();
  const siswa = profiles.filter((p) => p.role === "siswa");
  const [flash, setFlash] = useState("");

  function doExport() {
    const blob = new Blob([exportData()], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "classton-data.json";
    a.click();
    URL.revokeObjectURL(a.href);
  }

  function doImport(file: File) {
    file.text().then((t) => {
      if (importData(t)) setFlash("Data berhasil diimpor.");
      else setFlash("File tidak valid.");
    });
  }

  return (
    <div className="grid-bg min-h-screen">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <button onClick={() => history.back()} className="text-sm text-mute hover:text-ink">
          ← Kembali
        </button>
        <h1 className="text-lg font-semibold text-level">Dashboard Guru</h1>
      </header>

      <div className="mx-auto max-w-6xl px-5 pb-16">
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="glass rounded-xl p-4">
            <div className="text-3xl font-bold text-code">{siswa.length}</div>
            <div className="text-sm text-mute">Siswa</div>
          </div>
          <div className="glass rounded-xl p-4">
            <div className="text-3xl font-bold text-run">{classes.length}</div>
            <div className="text-sm text-mute">Kelas</div>
          </div>
          <div className="glass rounded-xl p-4">
            <div className="text-3xl font-bold text-xp">{siswa.reduce((a, s) => a + s.xp, 0)}</div>
            <div className="text-sm text-mute">Total XP</div>
          </div>
        </div>

        <div className="glass mt-5 rounded-xl p-4">
          <h2 className="font-semibold">Kelas</h2>
          {classes.length === 0 ? (
            <p className="mt-2 text-sm text-mute">Belum ada kelas. Buat kelas saat onboarding sebagai Guru.</p>
          ) : (
            <ul className="mt-2 space-y-2">
              {classes.map((c) => (
                <li key={c.id} className="flex items-center justify-between rounded-lg bg-white/5 px-3 py-2">
                  <span>{c.name}</span>
                  <span className="font-mono text-sm text-run">{c.code}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="glass mt-5 rounded-xl p-4">
          <h2 className="font-semibold">Progres siswa</h2>
          {siswa.length === 0 ? (
            <p className="mt-2 text-sm text-mute">
              Belum ada data siswa di perangkat ini. Import data dari perangkat siswa untuk memantau.
            </p>
          ) : (
            <div className="mt-3 overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left text-mute">
                    <th className="py-2 pr-4">Nama</th>
                    <th className="py-2 pr-4">Kelas</th>
                    <th className="py-2 pr-4">Bab selesai</th>
                    <th className="py-2 pr-4">XP</th>
                    <th className="py-2">Level</th>
                  </tr>
                </thead>
                <tbody>
                  {siswa.map((s) => (
                    <tr key={s.id} className="border-t border-white/10">
                      <td className="py-2 pr-4">{s.name}</td>
                      <td className="py-2 pr-4 font-mono text-xs text-run">{s.classCode ?? "—"}</td>
                      <td className="py-2 pr-4">{s.done.length}/10</td>
                      <td className="py-2 pr-4 text-xp">{s.xp}</td>
                      <td className="py-2 text-level">{levelOf(s.xp)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <div className="glass mt-5 grid gap-4 rounded-xl p-4 sm:grid-cols-2">
          <div>
            <h2 className="font-semibold">Export data</h2>
            <p className="mt-1 text-sm text-mute">Simpan data lokal ke file JSON.</p>
            <button
              onClick={doExport}
              className="mt-3 rounded-lg border border-run/40 bg-run/10 px-4 py-2 text-sm text-run hover:bg-run/20 transition"
            >
              Download JSON
            </button>
          </div>
          <div>
            <h2 className="font-semibold">Import data</h2>
            <p className="mt-1 text-sm text-mute">Muat data siswa dari perangkat lain.</p>
            <input
              type="file"
              accept="application/json"
              onChange={(e) => e.target.files?.[0] && doImport(e.target.files[0])}
              className="mt-3 block text-sm text-mute file:mr-3 file:rounded-lg file:border file:border-code/40 file:bg-code/10 file:px-4 file:py-2 file:text-sm file:text-code hover:file:bg-code/20"
            />
          </div>
        </div>

        {flash && <p className="mt-3 text-sm text-run">{flash}</p>}
      </div>
    </div>
  );
}
