import React from 'react'

type Props = {
  eyeX?: number
  eyeY?: number
}

/** A lightweight vector portrait that stays crisp and transparent at every size. */
export default function AvatarPortrait({ eyeX = 0, eyeY = 0 }: Props) {
  const eyeStyle = (x: number): React.CSSProperties => ({
    transform: `translate(${eyeX}px, ${eyeY}px)`,
    transformOrigin: `${x}px 0`,
  })

  return (
    <svg className="avatar-illustration" viewBox="0 0 400 480" role="img" aria-labelledby="avatar-title">
      <title id="avatar-title">Stylized portrait of Reethu S.</title>
      <defs>
        <linearGradient id="jacket" x1="0" x2="1" y1="0" y2="1"><stop stopColor="#7d334b"/><stop offset="1" stopColor="#48202f"/></linearGradient>
        <linearGradient id="skin" x1="0" x2="1" y1="0" y2="1"><stop stopColor="#f3c7a6"/><stop offset="1" stopColor="#d99572"/></linearGradient>
        <linearGradient id="hair" x1="0" x2="1" y1="0" y2="1"><stop stopColor="#49302d"/><stop offset="1" stopColor="#211a1b"/></linearGradient>
      </defs>
      {/* Shoulders and jacket */}
      <path d="M35 480c8-87 55-131 165-131s157 44 165 131H35Z" fill="url(#jacket)"/>
      <path d="m155 356 45 64 45-64-20-24h-50l-20 24Z" fill="#fff8ed"/>
      <path d="m155 356 45 64-34 60-47-107 36-17Zm90 0-45 64 34 60 47-107-36-17Z" fill="#b7c9a2"/>
      {/* Neck */}
      <path d="M163 306h74v73c0 25-74 25-74 0v-73Z" fill="url(#skin)"/>
      {/* Ears */}
      <ellipse cx="116" cy="221" rx="19" ry="31" fill="#dc9a78"/>
      <ellipse cx="284" cy="221" rx="19" ry="31" fill="#dc9a78"/>
      {/* Face */}
      <path d="M119 177c0-59 35-96 81-96s81 37 81 96v61c0 63-37 103-81 103s-81-40-81-103v-61Z" fill="url(#skin)"/>
      {/* Hair cap and sweeping fringe */}
      <path d="M111 205c-9-67 3-116 37-144 27-23 74-31 111-8 43 26 45 82 31 145-10-12-17-31-19-48-28 15-63 14-91 4-17-6-31-16-42-28-3 32-12 59-27 79Z" fill="url(#hair)"/>
      <path d="M139 151c15-46 44-70 82-74-21 22-24 43-19 65 21-7 39-21 53-39-5 36 7 62 25 83-34-12-55-33-68-57-19 24-45 38-73 42v-20Z" fill="#5b3b35"/>
      {/* Brows */}
      <path d="M145 202c13-9 29-9 42-1M213 201c14-8 30-8 43 1" fill="none" stroke="#50302a" strokeWidth="7" strokeLinecap="round"/>
      {/* Eyes and tracking pupils */}
      <ellipse cx="166" cy="225" rx="20" ry="14" fill="#fffaf2"/>
      <ellipse cx="234" cy="225" rx="20" ry="14" fill="#fffaf2"/>
      <g className="portrait-eye" style={eyeStyle(166)}><circle cx="166" cy="226" r="8" fill="#704329"/><circle cx="166" cy="226" r="4" fill="#211a1b"/><circle cx="169" cy="223" r="2" fill="#fff"/></g>
      <g className="portrait-eye" style={eyeStyle(234)}><circle cx="234" cy="226" r="8" fill="#704329"/><circle cx="234" cy="226" r="4" fill="#211a1b"/><circle cx="237" cy="223" r="2" fill="#fff"/></g>
      {/* Nose, smile, and subtle cheeks */}
      <path d="M199 229c-2 17-11 31-8 37 4 5 12 6 18 2" fill="none" stroke="#c77f63" strokeWidth="4" strokeLinecap="round"/>
      <ellipse cx="145" cy="259" rx="16" ry="8" fill="#d88479" opacity=".28"/>
      <ellipse cx="255" cy="259" rx="16" ry="8" fill="#d88479" opacity=".28"/>
      <path d="M176 281c14 15 34 16 48 0" fill="none" stroke="#9b4e50" strokeWidth="5" strokeLinecap="round"/>
      {/* Small gold earrings */}
      <circle cx="113" cy="252" r="6" fill="#d6ad66"/><circle cx="287" cy="252" r="6" fill="#d6ad66"/>
    </svg>
  )
}
