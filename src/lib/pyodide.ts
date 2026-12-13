const INDEX_URL = "https://cdn.jsdelivr.net/pyodide/v0.26.4/full/";

// ponytail: script CDN + any typing; bundle local pyodide assets only if offline use matters.
let pyPromise: Promise<any> | null = null;

function injectScript(src: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const s = document.createElement("script");
    s.src = src;
    s.onload = () => resolve();
    s.onerror = () => reject(new Error("Gagal memuat Pyodide dari CDN"));
    document.head.appendChild(s);
  });
}

export function loadPy(): Promise<any> {
  if (!pyPromise) {
    pyPromise = (async () => {
      if (!(window as any).loadPyodide) await injectScript(INDEX_URL + "pyodide.js");
      return (window as any).loadPyodide({ indexURL: INDEX_URL });
    })().catch((e) => {
      pyPromise = null;
      throw e;
    });
  }
  return pyPromise;
}

export type RunResult = { out: string; ok: boolean };

export async function runPython(code: string, stdinLines: string[] = []): Promise<RunResult> {
  const py = await loadPy();
  const inputs = [...stdinLines];
  let out = "";
  py.setStdout({ batched: (s: string) => (out += s + "\n") });
  py.setStderr({ batched: (s: string) => (out += s + "\n") });
  py.setStdin({ stdin: () => (inputs.length ? inputs.shift()! + "\n" : "") });
  let ok = true;
  try {
    await py.runPythonAsync(code);
  } catch (e: any) {
    ok = false;
    out += String(e?.message ?? e);
  }
  return { out: out.trimEnd(), ok };
}
