const modul = import.meta.glob('./topik/*/*.json', { eager: true, import: 'default' })

export const semuaTopik = Object.values(modul).sort((a, b) => a.bahasa.localeCompare(b.bahasa) || a.urutan - b.urutan)

export const topikBahasa = bahasa => semuaTopik.filter(t => t.bahasa === bahasa)
