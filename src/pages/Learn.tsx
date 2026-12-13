import { useState } from "react";
import { lessons } from "../content/lessons";
import { completeLesson, currentProfile, levelOf } from "../lib/storage";
import Runner from "../components/Runner";

export default function Learn() {
  const [slug, setSlug] = useState(lessons[0].slug);
  const lesson = lessons.find((l) => l.slug === slug)!;
  const me = currentProfile();
  const [quizPick, setQuizPick] = useState<number | null>(null);
  const [quizOk, setQuizOk] = useState(false);
  const [chalOut, setChalOut] = useState<string | null>(null);
  const [chalPass, setChalPass] = useState(false);
  const [msg, setMsg] = useState("");

  function answer(i: number) {
    setQuizPick(i);
    if (i === lesson.quiz.answer) {
      setQuizOk(true);
      setMsg("Jawaban benar. +XP saat tantangan selesai.");
    } else {
      setQuizOk(false);
      setMsg("Belum tepat, coba lagi.");
    }
  }

  function onChallengeRun(out: string, ok: boolean, code: string) {
    setChalOut(out);
    const pass = ok && lesson.challenge.expect.some((e) => out.includes(e));
    setChalPass(pass);
    if (pass) {
      completeLesson(lesson.slug, lesson.xp, { code, passed: true, at: new Date().toISOString() });
      setMsg(`Selesai! +${lesson.xp} XP.`);
    } else {
      setMsg(ok ? "Output belum sesuai, coba lagi." : "Ada error, periksa kode.");
    }
  }

  const done = me?.done.includes(lesson.slug);

  return (
    <div className="grid-bg min-h-screen">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <button onClick={() => history.back()} className="text-sm text-mute hover:text-ink">
          ← Kembali
        </button>
        <div className="flex items-center gap-4 text-xs">
          <span className="text-xp">XP {me?.xp ?? 0}</span>
          <span className="text-level">Level {me ? levelOf(me.xp) : 1}</span>
          <span className="text-run">🔥 {me?.streak ?? 0}</span>
        </div>
      </header>

      <div className="mx-auto grid max-w-6xl gap-6 px-5 pb-16 lg:grid-cols-[240px_1fr]">
        <aside className="glass h-fit rounded-xl p-3 lg:sticky lg:top-4">
          <h2 className="px-2 py-1 text-xs font-semibold uppercase tracking-widest text-mute">Bab</h2>
          <nav className="mt-1 flex gap-1 overflow-x-auto lg:flex-col">
            {lessons.map((l) => {
              const isDone = me?.done.includes(l.slug);
              return (
                <button
                  key={l.slug}
                  onClick={() => {
                    setSlug(l.slug);
                    setQuizPick(null);
                    setQuizOk(false);
                    setChalOut(null);
                    setChalPass(false);
                    setMsg("");
                  }}
                  className={`flex items-center gap-2 rounded-lg px-2 py-2 text-left text-sm whitespace-nowrap transition lg:whitespace-normal ${
                    l.slug === slug ? "bg-code/15 text-code" : "text-mute hover:text-ink"
                  }`}
                >
                  <span className="font-mono text-xs">{String(l.chapter).padStart(2, "0")}</span>
                  <span className="flex-1">{l.title}</span>
                  <span className={isDone ? "text-run" : "text-white/20"}>✓</span>
                </button>
              );
            })}
          </nav>
        </aside>

        <main className="min-w-0">
          <div className="mb-4 flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-level/15 px-3 py-1 text-xs font-mono text-level">
              Bab {lesson.chapter}
            </span>
            <span className="rounded-full bg-xp/15 px-3 py-1 text-xs font-mono text-xp">
              +{lesson.xp} XP
            </span>
            {done && <span className="rounded-full bg-run/15 px-3 py-1 text-xs text-run">Selesai</span>}
          </div>

          <h1 className="text-3xl font-bold">{lesson.title}</h1>
          <p className="mt-3 leading-relaxed text-mute">{lesson.theory}</p>

          <h2 className="mt-8 text-lg font-semibold text-code">Contoh</h2>
          <div className="glass mt-2 rounded-xl overflow-hidden">
            <pre className="overflow-auto p-4 font-mono text-sm leading-relaxed text-run">
              {lesson.example}
            </pre>
          </div>

          <h2 className="mt-8 text-lg font-semibold text-code">Coba jalankan contohnya</h2>
          <div className="mt-2">
            <Runner initialCode={lesson.example} />
          </div>

          <h2 className="mt-8 text-lg font-semibold text-code">Kuis</h2>
          <div className="glass mt-2 rounded-xl p-4">
            <p className="font-medium">{lesson.quiz.q}</p>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {lesson.quiz.options.map((opt, i) => (
                <button
                  key={i}
                  onClick={() => answer(i)}
                  className={`rounded-lg border px-3 py-2 text-left text-sm transition ${
                    quizPick === i
                      ? i === lesson.quiz.answer
                        ? "border-run bg-run/15 text-run"
                        : "border-red-400/60 bg-red-400/10 text-red-300"
                      : "border-white/15 text-mute hover:border-white/30"
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>

          <h2 className="mt-8 text-lg font-semibold text-code">Tantangan</h2>
          <p className="mt-1 text-sm text-mute">{lesson.challenge.prompt}</p>
          <div className="mt-2">
            <Runner
              initialCode={lesson.challenge.starter}
              stdin={lesson.challenge.stdin}
              onRun={onChallengeRun}
            />
          </div>

          {chalOut !== null && (
            <div
              className={`mt-3 rounded-xl border p-3 text-sm ${
                chalPass ? "border-run/60 bg-run/10 text-run" : "border-red-400/50 bg-red-400/10 text-red-300"
              }`}
            >
              {chalPass ? "Berhasil!" : "Belum. Lihat output, lalu coba lagi."}
            </div>
          )}
          {msg && <p className="mt-3 text-sm text-mute">{msg}</p>}
        </main>
      </div>
    </div>
  );
}
