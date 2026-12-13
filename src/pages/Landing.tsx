import Hero3D from "../components/Hero3D";
import Runner from "../components/Runner";

export default function Landing({ onStart }: { onStart: () => void }) {
  return (
    <div className="grid-bg min-h-screen">
      <header className="mx-auto flex max-w-5xl items-center justify-between px-5 py-5">
        <span className="font-mono text-lg font-semibold text-code">ClassTon</span>
        <button
          onClick={onStart}
          className="rounded-lg border border-code/40 bg-code/10 px-4 py-2 text-sm text-code hover:bg-code/20 transition"
        >
          Masuk
        </button>
      </header>

      <section className="mx-auto grid max-w-5xl items-center gap-8 px-5 py-16 md:grid-cols-[1.3fr_1fr]">
        <div>
          <p className="mb-3 font-mono text-xs uppercase tracking-widest text-xp">Python · SMP · Interaktif</p>
          <h1 className="text-4xl font-bold leading-tight sm:text-5xl">
            Belajar Python
            <br />
            <span className="text-code">langsung di browser.</span>
          </h1>
          <p className="mt-4 max-w-md text-mute">
            Materi bertahap, editor kode asli, kuis, tantangan otomatis, XP, dan dashboard guru.
            Tanpa install apa pun.
          </p>
          <button
            onClick={onStart}
            className="mt-7 rounded-xl bg-code px-6 py-3 font-semibold text-void glow-code hover:brightness-110 transition"
          >
            Mulai belajar
          </button>
        </div>
        <Hero3D />
      </section>

      <section className="mx-auto max-w-5xl px-5 pb-10">
        <h2 className="mb-3 text-lg font-semibold">Coba sekarang</h2>
        <Runner initialCode={'nama = "dunia"\nprint("Halo", nama)\nfor i in range(3):\n    print("Python ke-", i + 1)'} />
      </section>

      <section className="mx-auto grid max-w-5xl gap-4 px-5 pb-20 sm:grid-cols-3">
        {[
          ["10 bab", "Dari print sampai OOP dan proyek akhir."],
          ["Auto-check", "Kode dicek otomatis, dapat XP bila benar."],
          ["Mode guru", "Pantau progres kelas dari satu dashboard."],
        ].map(([t, d]) => (
          <div key={t} className="glass rounded-xl p-4">
            <h3 className="font-semibold text-run">{t}</h3>
            <p className="mt-1 text-sm text-mute">{d}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
