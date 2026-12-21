const label = {
  menyapa: 'Adsa melambai menyapa',
  berpikir: 'Adsa sedang berpikir',
  senang: 'Adsa senang sambil mengacungkan jempol',
  menyemangati: 'Adsa menyemangati dengan tangan mengepal',
}
const kulit = '#f2c29b', kulitGelap = '#d9a27a', rambut = '#20242c', celana = '#334155', sepatu = '#1e293b', bibir = '#8a4b3a'

export default function Adsa({ ekspresi = 'menyapa', ukuran = 120, className = '' }) {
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

      <path d="M74 122 C60 132 50 148 48 162" fill="none" stroke="var(--accent)" strokeWidth="16" strokeLinecap="round" />
      <rect x="100" y="90" width="20" height="20" rx="8" fill={kulitGelap} />
      <path d="M76 114 C82 106 94 102 110 102 C126 102 138 106 144 114 L152 176 C152 184 144 188 136 188 H84 C76 188 68 184 68 176 Z" fill="var(--accent)" />
      <path d="M88 158 H132 V174 C132 179 128 182 124 182 H96 C92 182 88 179 88 174 Z" fill="var(--accent-fg)" opacity="0.14" />
      <path d="M102 112 V132 M118 112 V128" fill="none" stroke="var(--accent-fg)" strokeWidth="2.4" strokeLinecap="round" opacity="0.75" />
      <circle cx="102" cy="134" r="2.2" fill="var(--accent-fg)" opacity="0.75" />
      <circle cx="118" cy="130" r="2.2" fill="var(--accent-fg)" opacity="0.75" />

      <rect x="22" y="138" width="48" height="32" rx="6" fill="#94a3b8" />
      <rect x="27" y="143" width="38" height="22" rx="3" fill="var(--accent-soft)" />
      <circle cx="46" cy="154" r="3" fill="var(--accent)" opacity="0.7" />
      <path d="M28 174 H62" fill="none" stroke="#64748b" strokeWidth="3" strokeLinecap="round" />
      <circle cx="49" cy="164" r="7" fill={kulit} />

      <circle cx="75" cy="70" r="7" fill={kulit} />
      <circle cx="145" cy="70" r="7" fill={kulit} />
      <ellipse cx="110" cy="66" rx="35" ry="36" fill={kulit} />
      <path d="M75 66 C74 40 90 25 111 25 C132 25 147 41 145 68 C142 58 136 52 128 51 C121 46 109 46 100 49 C91 51 82 57 75 66 Z" fill={rambut} />
      <path d="M92 38 C100 32 112 31 122 34" fill="none" stroke="#3a4150" strokeWidth="3" strokeLinecap="round" />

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
        <path d="M148 122 C164 118 176 102 180 84" fill="none" stroke="var(--accent)" strokeWidth="16" strokeLinecap="round" />
        <circle cx="181" cy="76" r="9" fill={kulit} />
        <ellipse cx="190" cy="79" rx="3.4" ry="6" fill={kulit} transform="rotate(28 190 79)" />
      </g>}
      {e === 'berpikir' && <>
        <path d="M148 122 L165 148 L131 101" fill="none" stroke="var(--accent)" strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="128" cy="96" r="8" fill={kulit} />
      </>}
      {e === 'senang' && <>
        <path d="M148 122 C164 124 174 112 178 98" fill="none" stroke="var(--accent)" strokeWidth="16" strokeLinecap="round" />
        <circle cx="179" cy="91" r="9.5" fill={kulit} />
        <rect x="175" y="71" width="7.5" height="16" rx="3.7" fill={kulit} />
      </>}
      {e === 'menyemangati' && <>
        <path d="M148 122 C162 120 170 108 170 96" fill="none" stroke="var(--accent)" strokeWidth="16" strokeLinecap="round" />
        <circle cx="170" cy="88" r="9" fill={kulit} />
        <path d="M165 86 H175 M166 91 H174" fill="none" stroke={kulitGelap} strokeWidth="1.6" strokeLinecap="round" />
      </>}
    </svg>
  )
}
