import React, { useState } from 'react'
import { fmt } from '../useStore'

export default function ProductCard({ product, qty, onChangeQty }) {
  const [imgError, setImgError] = useState(false)
  const hasPromo = product.price2 > 0

  return (
    <div
      style={{
        background: '#0D0D0D',
        border: `2px solid ${qty > 0 ? '#CC0000' : '#1A1A1A'}`,
        position: 'relative',
        transition: 'all 0.3s',
        overflow: 'hidden',
        clipPath: 'polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 12px 100%, 0 calc(100% - 12px))',
        animation: 'cardPop 0.3s ease',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.borderColor = '#CC0000'
        e.currentTarget.style.transform = 'translateY(-4px)'
        e.currentTarget.style.boxShadow = '0 8px 30px rgba(204,0,0,0.3)'
      }}
      onMouseLeave={e => {
        e.currentTarget.style.borderColor = qty > 0 ? '#CC0000' : '#1A1A1A'
        e.currentTarget.style.transform = 'translateY(0)'
        e.currentTarget.style.boxShadow = 'none'
      }}
    >
      {/* Image */}
      <div style={{ position: 'relative', aspectRatio: '1', overflow: 'hidden', background: '#111' }}>
        {product.img && !imgError ? (
          <img
            src={product.img}
            alt={product.name}
            onError={() => setImgError(true)}
            style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s' }}
            onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.05)'}
            onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
          />
        ) : (
          <div style={{
            width: '100%', height: '100%', display: 'flex',
            alignItems: 'center', justifyContent: 'center',
            fontSize: '64px', background: '#111',
          }}>
            {product.emoji}
          </div>
        )}

        {/* Promo badge */}
        {hasPromo && (
          <div style={{
            position: 'absolute', top: '10px', right: '10px',
            background: '#FFD700', color: '#000',
            fontFamily: "'Permanent Marker', cursive", fontSize: '10px',
            padding: '4px 8px', transform: 'rotate(3deg)',
            borderRadius: '2px', boxShadow: '2px 2px 0 #000',
            whiteSpace: 'nowrap',
          }}>
            2×1 💥
          </div>
        )}

        {/* Qty badge */}
        {qty > 0 && (
          <div style={{
            position: 'absolute', top: '10px', left: '10px',
            background: '#CC0000', color: '#fff',
            fontFamily: "'Oswald', sans-serif", fontSize: '13px',
            fontWeight: 700, padding: '3px 8px',
            borderRadius: '2px',
          }}>
            ×{qty}
          </div>
        )}
      </div>

      {/* Info */}
      <div style={{ padding: '14px' }}>
        <div style={{
          fontFamily: "'Oswald', sans-serif", fontSize: '15px',
          fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px',
          color: '#F5F0E8', marginBottom: '8px',
        }}>
          {product.name}
        </div>

        {/* Pricing */}
        <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', marginBottom: '12px', flexWrap: 'wrap' }}>
          <span style={{ fontFamily: "'Permanent Marker', cursive", fontSize: '20px', color: '#39FF14' }}>
            ${fmt(product.price1)}
          </span>
          {hasPromo && (
            <span style={{
              fontSize: '11px', color: '#FFD700',
              background: '#1A0000', border: '1px solid #CC0000',
              padding: '2px 6px', borderRadius: '2px', whiteSpace: 'nowrap',
            }}>
              2×${fmt(product.price2)}
            </span>
          )}
        </div>

        {/* Qty control */}
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <button
            onClick={() => onChangeQty(product.id, -1)}
            style={{
              width: '36px', height: '36px', background: qty > 0 ? '#CC0000' : '#1A1A1A',
              border: 'none', color: '#fff', fontSize: '22px', cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              transition: 'all 0.15s', fontFamily: "'Permanent Marker', cursive",
              clipPath: 'polygon(0 0, 100% 0, 100% 100%, 4px 100%, 0 calc(100% - 4px))',
              flexShrink: 0,
            }}
            onMouseEnter={e => qty > 0 && (e.currentTarget.style.background = '#FF1111')}
            onMouseLeave={e => e.currentTarget.style.background = qty > 0 ? '#CC0000' : '#1A1A1A'}
          >
            −
          </button>
          <div style={{
            minWidth: '44px', height: '36px',
            background: '#1A1A1A', borderTop: '1px solid #333', borderBottom: '1px solid #333',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: "'Oswald', sans-serif", fontSize: '18px',
            fontWeight: 700, color: qty > 0 ? '#39FF14' : '#F5F0E8',
          }}>
            {qty}
          </div>
          <button
            onClick={() => onChangeQty(product.id, 1)}
            style={{
              width: '36px', height: '36px', background: '#CC0000',
              border: 'none', color: '#fff', fontSize: '22px', cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              transition: 'all 0.15s', fontFamily: "'Permanent Marker', cursive",
              clipPath: 'polygon(0 0, calc(100% - 4px) 0, 100% 4px, 100% 100%, 0 100%)',
              flexShrink: 0,
            }}
            onMouseEnter={e => e.currentTarget.style.background = '#FF1111'}
            onMouseLeave={e => e.currentTarget.style.background = '#CC0000'}
          >
            +
          </button>
        </div>
      </div>
    </div>
  )
}
