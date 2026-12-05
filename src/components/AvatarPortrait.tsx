import React from 'react'

type Props = {
  eyeX?: number
  eyeY?: number
}

/** A crisp, transparent vector portrait with subtle cursor-tracking eyes. */
export default function AvatarPortrait({ eyeX = 0, eyeY = 0 }: Props) {
  const eyeStyle = (x: number): React.CSSProperties => ({
    transform: `translate(${eyeX}px, ${eyeY}px)`,
    transformOrigin: `${x}px 0`,
  })

  return (
    <svg className="avatar-illustration" viewBox="0 0 400 480" role="img" aria-labelledby="avatar-title">
      <title id="avatar-title">Friendly professional portrait of Reethu S.</title>
      <defs>
        <linearGradient id="avatar-jacket" x1="0" x2="1" y1="0" y2="1"><stop stopColor="#78364b"/><stop offset="1" stopColor="#48202f"/></linearGradient>
        <linearGradient id="avatar-skin" x1="0" x2=".85" y1="0" y2="1"><stop stopColor="#e9b18f"/><stop offset="1" stopColor="#cf896b"/></linearGradient>
        <linearGradient id="avatar-hair" x1="0" x2="1" y1="0" y2="1"><stop stopColor="#49302d"/><stop offset=".55" stopColor="#2c2020"/><stop offset="1" stopColor="#1e191a"/></linearGradient>
      </defs>

      {/* Burgundy blazer and sage-and-ivory collared shirt */}
      <path d="M22 480c8-82 48-130 135-145l43 28 43-28c87 15 127 63 135 145H22Z" fill="url(#avatar-jacket)"/>
      <path d="m155 337 45 45 45-45 24 11-27 79-42-34-42 34-27-79 24-11Z" fill="#fffaf0"/>
      <path d="m155 337 45 45-34 40-40-66 29-19Zm90 0-45 45 34 40 40-66-29-19Z" fill="#b7c9a2"/>
      <path d="m193 382 7 7 7-7 12 98h-38l12-98Z" fill="#f7f4ec"/>

      {/* Neck, ears and softly shaped face */}
      <path d="M163 296h74v78c0 26-74 26-74 0v-78Z" fill="url(#avatar-skin)"/>
      <ellipse cx="116" cy="221" rx="18" ry="29" fill="#d99574"/>
      <ellipse cx="284" cy="221" rx="18" ry="29" fill="#d99574"/>
      <path d="M119 174c0-57 34-93 81-93s81 36 81 93v62c0 62-37 101-81 101s-81-39-81-101v-62Z" fill="url(#avatar-skin)"/>

      {/* Dark hair tied back, center-parted with soft face-framing strands */}
      <path d="M112 207c-10-66-1-119 34-148 32-27 83-29 117-3 35 27 38 81 25 148-9-13-15-33-17-55-8 12-18 20-30 26-7-28-19-48-37-61-4 26-17 46-37 60-13 9-30 15-48 18-1 7-3 12-7 15Z" fill="url(#avatar-hair)"/>
      <path d="M199 86c-3 24-13 45-30 61-13 13-29 21-48 25l2 31c24-3 44-12 60-26 16-14 27-32 34-55 12 20 30 35 55 43l-4-31c-17-8-30-21-39-39-8-15-12-30-13-44-8 10-13 22-17 35Z" fill="#392625"/>
      <path d="M126 196c-9 40-7 83 4 116 5 15 12 26 21 34-21-12-36-35-43-67-7-31-5-61 1-87l17 4Zm148 0c9 40 7 83-4 116-5 15-12 26-21 34 21-12 36-35 43-67 7-31 5-61-1-87l-17 4Z" fill="#2a2020"/>
      <path d="M134 154c18-12 33-29 43-49m89 47c-15-10-26-24-34-41" fill="none" stroke="#62413a" strokeWidth="6" strokeLinecap="round"/>
      <path d="M124 211c-3 29-1 56 6 76m140-76c3 29 1 56-6 76" fill="none" stroke="#49302d" strokeWidth="8" strokeLinecap="round"/>

      {/* Natural brows and expressive warm-brown eyes */}
      <path d="M143 201c14-10 31-10 45-2m24 0c14-9 31-8 45 2" fill="none" stroke="#49302d" strokeWidth="7" strokeLinecap="round"/>
      <path d="M144 224c10-15 33-17 46-1-10 15-33 17-46 1Zm66 0c10-15 33-17 46-1-10 15-33 17-46 1Z" fill="#fffaf3"/>
      <g className="portrait-eye" style={eyeStyle(167)}><circle cx="167" cy="224" r="9" fill="#70452d"/><circle cx="167" cy="224" r="5" fill="#241b19"/><circle cx="170" cy="221" r="2.2" fill="#fff"/></g>
      <g className="portrait-eye" style={eyeStyle(233)}><circle cx="233" cy="224" r="9" fill="#70452d"/><circle cx="233" cy="224" r="5" fill="#241b19"/><circle cx="236" cy="221" r="2.2" fill="#fff"/></g>
      <path d="M143 223c10-15 33-17 47-1m20 0c10-15 33-17 47-1" fill="none" stroke="#54372e" strokeWidth="3" strokeLinecap="round"/>

      {/* Gentle nose, warm cheeks and friendly smile */}
      <path d="M199 229c-2 17-10 29-8 36 3 5 11 6 17 2" fill="none" stroke="#bd795f" strokeWidth="3.5" strokeLinecap="round"/>
      <ellipse cx="145" cy="258" rx="17" ry="8" fill="#cf7772" opacity=".23"/>
      <ellipse cx="255" cy="258" rx="17" ry="8" fill="#cf7772" opacity=".23"/>
      <path d="M176 279c14 13 34 14 48 0" fill="none" stroke="#994e50" strokeWidth="4.5" strokeLinecap="round"/>
      <path d="M182 281c10 6 25 6 36 0" fill="none" stroke="#f2d1bd" strokeWidth="2" strokeLinecap="round"/>

      {/* Tiny pearl stud earrings */}
      <circle cx="112" cy="251" r="6.5" fill="#fff3d8" stroke="#c6a567" strokeWidth="2"/>
      <circle cx="288" cy="251" r="6.5" fill="#fff3d8" stroke="#c6a567" strokeWidth="2"/>
    </svg>
  )
}
