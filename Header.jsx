import React from 'react'

const styles = {
  header: {
    position: 'sticky', top: 0, zIndex: 100,
    background: '#000',
    borderBottom: '3px solid #CC0000',
    padding: '10px 20px',
    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    boxShadow: '0 4px 24px rgba(204,0,0,0.4)',
  },
  logoArea: { display: 'flex', alignItems: 'center', gap: '12px' },
  logoText: { lineHeight: 1 },
  logoTitle: {
    fontFamily: "'Rock Salt', cursive", fontSize: 'clamp(14px, 3vw, 20px)',
    color: '#CC0000', textShadow: '2px 2px 0 #000, -1px -1px 0 #8B0000',
    letterSpacing: '2px',
  },
  logoSub: {
    fontFamily: "'Permanent Marker', cursive", fontSize: '11px',
    color: '#FFD700', letterSpacing: '3px', marginTop: '3px',
  },
  headerRight: { display: 'flex', alignItems: 'center', gap: '10px' },
  cartBtn: {
    position: 'relative', background: '#CC0000',
    border: '2px solid #FF4444', color: '#fff',
    padding: '9px 18px', cursor: 'pointer',
    fontFamily: "'Permanent Marker', cursive", fontSize: '14px',
    letterSpacing: '1px', transition: 'all 0.2s',
    clipPath: 'polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 8px 100%, 0 calc(100% - 8px))',
  },
  cartCount: {
    position: 'absolute', top: '-8px', right: '-8px',
    background: '#FFD700', color: '#000',
    borderRadius: '50%', width: '22px', height: '22px',
    fontSize: '12px', display: 'flex', alignItems: 'center',
    justifyContent: 'center', fontWeight: 'bold',
    fontFamily: "'Oswald', sans-serif",
  },
  adminBtn: {
    background: 'transparent', border: '1px solid #444',
    color: '#888', padding: '7px 14px', cursor: 'pointer',
    fontFamily: "'Special Elite', serif", fontSize: '12px',
    borderRadius: '3px', transition: 'all 0.2s',
  },
  stickerBand: {
    display: 'flex', gap: '20px', padding: '7px 20px',
    background: '#0D0D0D', borderBottom: '1px solid #1A1A1A',
    overflow: 'hidden', flexWrap: 'wrap', justifyContent: 'center',
  },
  sticker: { fontSize: '20px', display: 'inline-block', opacity: 0.7 },
}

const STICKERS = ['🎸','💋','💀','⚡','🖤','🤘','🌹','💣','🎵','🔥','⭐','🎸','💜','🤟']

export default function Header({ totalItems, onOpenCart, onToggleAdmin, adminVisible }) {
  return (
    <>
      <header style={styles.header}>
        <div style={styles.logoArea}>
          {/* Logo SVG */}
          <svg width="52" height="52" viewBox="0 0 52 52" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="52" height="52" fill="#000"/>
            <circle cx="26" cy="26" r="24" stroke="#CC0000" strokeWidth="2"/>
            <circle cx="26" cy="26" r="17" stroke="#1A1A1A" strokeWidth="1" strokeDasharray="3 3"/>
            <text x="26" y="19" textAnchor="middle" fontFamily="'Rock Salt'" fontSize="8" fill="#CC0000">EL</text>
            <text x="26" y="29" textAnchor="middle" fontFamily="'Rock Salt'" fontSize="8" fill="#CC0000">RITO</text>
            <text x="26" y="39" textAnchor="middle" fontFamily="'Permanent Marker'" fontSize="7" fill="#FFD700">ROCK</text>
          </svg>
          <div style={styles.logoText}>
            <div style={styles.logoTitle}>El Rito</div>
            <div style={styles.logoSub}>⚡ ROCK STORE ⚡</div>
          </div>
        </div>
        <div style={styles.headerRight}>
          <button
            style={{
              ...styles.adminBtn,
              ...(adminVisible ? { borderColor: '#CC0000', color: '#CC0000' } : {}),
            }}
            onClick={onToggleAdmin}
          >
            ⚙ Admin
          </button>
          <button
            style={styles.cartBtn}
            onClick={onOpenCart}
            onMouseEnter={e => { e.currentTarget.style.background = '#FF1111'; e.currentTarget.style.boxShadow = '0 0 16px rgba(204,0,0,0.6)' }}
            onMouseLeave={e => { e.currentTarget.style.background = '#CC0000'; e.currentTarget.style.boxShadow = 'none' }}
          >
            🛒 Carrito
            {totalItems > 0 && <span style={styles.cartCount}>{totalItems}</span>}
          </button>
        </div>
      </header>
      {/* Sticker Band */}
      <div style={styles.stickerBand}>
        {STICKERS.map((s, i) => (
          <span
            key={i}
            style={{
              ...styles.sticker,
              animation: `spin-slow ${i % 2 === 0 ? '8s' : '12s'} linear infinite`,
              animationDirection: i % 2 === 0 ? 'normal' : 'reverse',
            }}
          >
            {s}
          </span>
        ))}
      </div>
    </>
  )
}
