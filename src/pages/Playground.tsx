import Runner from "../components/Runner";

export default function Playground() {
  return (
    <div className="grid-bg min-h-screen">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <button onClick={() => history.back()} className="text-sm text-mute hover:text-ink">
          ← Kembali
        </button>
        <h1 className="text-lg font-semibold text-code">Playground bebas</h1>
      </header>
      <div className="mx-auto max-w-6xl px-5 pb-16">
        <p className="mb-4 text-sm text-mute">Tulis Python apa pun, jalankan, lihat hasilnya.</p>
        <Runner
          initialCode={'# pilih playground\nsalam = "Halo!"\nprint(salam)\nfor i in range(5):\n    print(i * i)'}
        />
      </div>
    </div>
  );
}
