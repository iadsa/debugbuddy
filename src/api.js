const URL = import.meta.env.VITE_GAS_URL
export async function call(action, data) {
  if (!URL) return null
  try {
    const r = await fetch(URL, { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify({ action, ...data }), signal: AbortSignal.timeout(15000) })
    const j = await r.json()
    return j.ok ? j : null
  } catch { return null }
}
export const sesi = crypto.randomUUID().slice(0, 8)
export const bacaLog = () => { try { return JSON.parse(localStorage.getItem('db-log')) || [] } catch { return [] } }
export function catat(sheet, baris) {
  const row = { timestamp: new Date().toISOString(), session_id: sesi, ...baris }
  try { localStorage.setItem('db-log', JSON.stringify([...bacaLog(), { sheet, ...row }])) } catch {}
  call('log', { sheet, row })
}
