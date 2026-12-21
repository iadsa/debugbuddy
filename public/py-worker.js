importScripts('https://cdn.jsdelivr.net/pyodide/v0.26.4/full/pyodide.js')
const siap = loadPyodide().then(p => (postMessage({ siap: true }), p))
siap.catch(() => postMessage({ gagal: true }))
onmessage = async ({ data }) => {
  const py = await siap
  const ns = py.toPy({ KODE: data.kode, MASUKAN: data.stdin })
  const hasil = await py.runPythonAsync(`
import io, sys, contextlib, json
out = io.StringIO(); err = None; baris = None
data = iter(MASUKAN.split("\\n"))
try:
    with contextlib.redirect_stdout(out):
        exec(compile(KODE, "kode", "exec"), {"input": lambda p="": next(data)})
except SyntaxError as e:
    err = type(e).__name__ + ": " + str(e.msg); baris = e.lineno
except BaseException as e:
    err = type(e).__name__ + ": " + str(e); t = e.__traceback__
    while t:
        if t.tb_frame.f_code.co_filename == "kode": baris = t.tb_lineno
        t = t.tb_next
json.dumps({"output": out.getvalue()[:4000], "error": err, "baris": baris})
`, { globals: ns })
  ns.destroy()
  postMessage(JSON.parse(hasil))
}
