importScripts('https://cdn.jsdelivr.net/pyodide/v0.26.4/full/pyodide.js')
const siap = loadPyodide().then(p => (postMessage({ siap: true }), p))
siap.catch(() => postMessage({ gagal: true }))
onmessage = async ({ data }) => {
  const py = await siap
  const ns = py.toPy({ KODE: data.kode, MASUKAN: data.stdin, MODE_TRACE: Boolean(data.trace) })
  const hasil = await py.runPythonAsync(`
import io, sys, contextlib, json
out = io.StringIO(); err = None; baris = None; jejak = []; terpotong = False
data_in = iter(MASUKAN.split("\\n"))
def aman(v):
    try:
        s = repr(v)
        return s[:60] + ("..." if len(s) > 60 else "")
    except Exception:
        return "?"
def pelacak(frame, event, arg):
    global terpotong
    if frame.f_code.co_filename == "kode" and event in ("line", "return"):
        if len(jejak) >= 200:
            terpotong = True
            return None
        lokal = {k: aman(v) for k, v in frame.f_locals.items() if not k.startswith("__") and not callable(v)}
        jejak.append({"baris": frame.f_lineno, "event": event, "variabel": lokal, "keluar": out.getvalue()[:500]})
    return pelacak
try:
    with contextlib.redirect_stdout(out):
        if MODE_TRACE:
            sys.settrace(pelacak)
        exec(compile(KODE, "kode", "exec"), {"input": lambda p="": next(data_in)})
except SyntaxError as e:
    err = type(e).__name__ + ": " + str(e.msg); baris = e.lineno
except BaseException as e:
    err = type(e).__name__ + ": " + str(e); t = e.__traceback__
    while t:
        if t.tb_frame.f_code.co_filename == "kode": baris = t.tb_lineno
        t = t.tb_next
finally:
    if MODE_TRACE:
        sys.settrace(None)
json.dumps({"output": out.getvalue()[:4000], "error": err, "baris": baris, "jejak": jejak if MODE_TRACE else None, "terpotong": terpotong})
`, { globals: ns })
  ns.destroy()
  postMessage(JSON.parse(hasil))
}
