// shortcut: tokenizer regex sederhana untuk pewarnaan sintaks, upgrade ke CodeMirror/Prism bila butuh f-string/heredoc/template literal.
const KATA = {
  python: new Set('and as assert async await break class continue def del elif else except False finally for from global if import in is lambda None nonlocal not or pass raise return True try while with yield'.split(' ')),
  c: new Set('auto break case char const continue default do double else enum extern float for goto if int long register return short signed sizeof static struct switch typedef union unsigned void volatile while'.split(' ')),
}
const BAWAAN = {
  python: new Set('abs bool dict enumerate float input int len list max min print range reversed round set sorted str sum tuple type zip'.split(' ')),
  c: new Set('printf scanf puts getchar putchar'.split(' ')),
}
const POLA = {
  python: /(#[^\n]*)|("""[\s\S]*?"""|'''[\s\S]*?'''|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*')|(\b\d+(?:\.\d+)?\b)|(\b[A-Za-z_]\w*\b)|([+\-*/%=<>!&|^~]+)/g,
  c: /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*')|(^[ \t]*#[ \t]*\w+)|(<[A-Za-z_][\w./]*>)|(\b\d+(?:\.\d+)?\b)|(\b[A-Za-z_]\w*\b)|([+\-*/%=<>!&|^~]+)/gm,
}

export function tokenKode(kode, bahasa = 'python') {
  const bhs = bahasa === 'c' ? 'c' : 'python'
  const teks = String(kode ?? '')
  const pola = new RegExp(POLA[bhs].source, POLA[bhs].flags)
  const hasil = []
  const dorong = (t, jenis = '') => { if (t) hasil.push({ teks: t, jenis }) }
  let akhir = 0, m
  while ((m = pola.exec(teks))) {
    if (m.index > akhir) dorong(teks.slice(akhir, m.index))
    const x = m[0]
    let jenis = ''
    if (x.startsWith('#')) jenis = bhs === 'python' ? 'komentar' : 'prepro'
    else if (x.startsWith('//') || x.startsWith('/*')) jenis = 'komentar'
    else if (/^["']/.test(x)) jenis = 'teks'
    else if (x.startsWith('<') && x.endsWith('>')) jenis = 'header'
    else if (/^\d/.test(x)) jenis = 'angka'
    else if (/^[A-Za-z_]/.test(x)) {
      if (KATA[bhs].has(x)) jenis = 'kata'
      else if (BAWAAN[bhs].has(x)) jenis = 'bawaan'
      else if (/^[ \t]*\(/.test(teks.slice(pola.lastIndex))) jenis = 'fungsi'
    } else jenis = 'operator'
    dorong(x, jenis)
    akhir = pola.lastIndex
  }
  if (akhir < teks.length) dorong(teks.slice(akhir))
  return hasil
}
