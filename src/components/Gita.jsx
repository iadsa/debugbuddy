const label = {
  menyapa: 'Gita melambai menyapa',
  berpikir: 'Gita sedang berpikir',
  senang: 'Gita senang sambil mengacungkan jempol',
  menyemangati: 'Gita menyemangati dengan tangan mengepal',
}
const kulit = '#f6c9a4', kulitGelap = '#e0aa82', rambut = '#2b2220', celana = '#3f4b5c', sepatu = '#1e293b', bibir = '#8a4b3a'

export default function Gita({ ekspresi = 'menyapa', ukuran = 120, className = '' }) {
  const e = label[ekspresi] ? ekspresi : 'menyapa'
  return (
    <svg viewBox="0 0 220 240" width={ukuran} height={Math.round(ukuran * 240 / 220)} role="img" aria-label={label[e]} className={`tokoh ${e === 'senang' ? 'tokoh-lompat' : ''} ${className}`}>
      <ellipse cx="110" cy="227" rx="56" ry="8" fill="var(--fg)" opacity="0.08" />
      <rect x="88" y="178" width="17" height="40" rx="6" fill={celana} />
      <rect x="115" y="178" width="17" height="40" rx="6" fill={celana} />
      <rect x="82" y="213" width="28" height="12" rx="6" fill={sepatu} />
      <rect x="110" y="213" width="28" height="12" rx="6" fill={sepatu} />
      <rect x="84" y="221" width="24" height="3.5" rx="1.75" fill="#e2e8f0" opacity="0.85" />
      <rect x="112" y="221" width="24" height="3.5" rx="1.75" fill="#e2e8f0" opacity="0.85" />

      <path d="M74 122 C60 132 50 148 48 162" fill="none" stroke="var(--amber)" strokeWidth="16" strokeLinecap="round" />
      <rect x="100" y="90" width="20" height="20" rx="8" fill={kulitGelap} />
      <path d="M76 114 C82 106 94 102 110 102 C126 102 138 106 144 114 L152 176 C152 184 144 188 136 188 H84 C76 188 68 184 68 176 Z" fill="var(--amber)" />
      <rect x="103" y="104" width="14" height="80" fill="#eef2f6" />
      <path d="M110 108 V180" fill="none" stroke="var(--amber-fg)" strokeWidth="2" opacity="0.35" />
      <path d="M84 162 H94 M126 162 H136" fill="none" stroke="var(--amber-fg)" strokeWidth="2.4" strokeLinecap="round" opacity="0.5" />

      <path d="M74 62 C72 34 90 22 111 22 C134 22 148 40 146 68 L151 108 C150 117 140 120 133 114 L87 114 C80 120 70 117 69 108 Z" fill={rambut} />
      <path d="M138 42 C158 40 174 58 170 86 C168 98 158 102 152 94 C158 78 154 62 136 54 Z" fill={rambut} />

      <rect x="26" y="130" width="44" height="52" rx="5" fill="#f1f5f9" />
      <rect x="26" y="130" width="9" height="52" rx="4" fill="var(--accent)" />
      <path d="M42 144 H62 M42 152 H58 M42 160 H62" fill="none" stroke="#94a3b8" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="50" cy="164" r="7" fill={kulit} />

      <ellipse cx="110" cy="66" rx="35" ry="36" fill={kulit} />
      <rect x="140" y="42" width="14" height="9" rx="4.5" transform="rotate(24 140 42)" fill="var(--accent)" />
      <path d="M76 64 C76 36 92 24 111 24 C130 24 146 38 145 66 C140 56 132 48 123 46 C117 54 106 56 96 52 C87 50 80 56 76 64 Z" fill={rambut} />
      <path d="M96 34 C104 29 116 28 124 32" fill="none" stroke="#4a3a35" strokeWidth="3" strokeLinecap="round" />

      <g className="tokoh-kedip">
        <ellipse cx="97" cy="69" rx="3.6" ry="5" fill="#1f2430" />
        <ellipse cx="123" cy="69" rx="3.6" ry="5" fill="#1f2430" />
        <circle cx="98.2" cy="67.2" r="1.2" fill="#fff" />
        <circle cx="124.2" cy="67.2" r="1.2" fill="#fff" />
      </g>

      {e !== 'berpikir' && <>
        <ellipse cx="88" cy="81" rx="5" ry="3" fill="#ef8f7a" opacity="0.35" />
        <ellipse cx="132" cy="81" rx="5" ry="3" fill="#ef8f7a" opacity="0.35" />
      </>}
      {e === 'menyapa' && <>
        <path d="M91 58 Q97 55 103 58 M117 58 Q123 55 129 58" fill="none" stroke={rambut} strokeWidth="2.4" strokeLinecap="round" />
        <path d="M100 84 Q110 92 120 84" fill="none" stroke={bibir} strokeWidth="2.6" strokeLinecap="round" />
      </>}
      {e === 'berpikir' && <>
        <path d="M91 58 H103 M117 54 Q123 51 129 54" fill="none" stroke={rambut} strokeWidth="2.4" strokeLinecap="round" />
        <ellipse cx="110" cy="88" rx="2.6" ry="3.2" fill={bibir} />
      </>}
      {e === 'senang' && <>
        <path d="M91 57 Q97 53 103 57 M117 57 Q123 53 129 57" fill="none" stroke={rambut} strokeWidth="2.4" strokeLinecap="round" />
        <path d="M96 82 Q110 101 124 82 Z" fill="#7a3b2e" />
        <path d="M100 83 H120 Q118 88 110 88 Q102 88 100 83 Z" fill="#fff" />
      </>}
      {e === 'menyemangati' && <>
        <path d="M91 56 L103 60 M117 60 L129 56" fill="none" stroke={rambut} strokeWidth="2.4" strokeLinecap="round" />
        <path d="M100 85 Q110 93 121 84" fill="none" stroke={bibir} strokeWidth="2.8" strokeLinecap="round" />
      </>}

      {e === 'menyapa' && <g className="tokoh-lambai">
        <path d="M148 122 C164 118 176 102 180 84" fill="none" stroke="var(--amber)" strokeWidth="16" strokeLinecap="round" />
        <circle cx="181" cy="76" r="9" fill={kulit} />
        <ellipse cx="190" cy="79" rx="3.4" ry="6" fill={kulit} transform="rotate(28 190 79)" />
      </g>}
      {e === 'berpikir' && <>
        <path d="M148 122 L165 148 L131 101" fill="none" stroke="var(--amber)" strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="128" cy="96" r="8" fill={kulit} />
      </>}
      {e === 'senang' && <>
        <path d="M148 122 C164 124 174 112 178 98" fill="none" stroke="var(--amber)" strokeWidth="16" strokeLinecap="round" />
        <circle cx="179" cy="91" r="9.5" fill={kulit} />
        <rect x="175" y="71" width="7.5" height="16" rx="3.7" fill={kulit} />
      </>}
      {e === 'menyemangati' && <>
        <path d="M148 122 C162 120 170 108 170 96" fill="none" stroke="var(--amber)" strokeWidth="16" strokeLinecap="round" />
        <circle cx="170" cy="88" r="9" fill={kulit} />
        <path d="M165 86 H175 M166 91 H174" fill="none" stroke={kulitGelap} strokeWidth="1.6" strokeLinecap="round" />
      </>}
    </svg>
  )
}
