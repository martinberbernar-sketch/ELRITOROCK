import React, { useState, useEffect } from 'react'
import { fmt, getWARaw } from '../useStore'

export default function Cart({ isOpen, onClose, cartItems, totalPrice, totalSavings, config, onRemove, buildWAMessage }) {
  const [copyFeedback, setCopyFeedback] = useState('')
  const [animate, setAnimate] = useState(false)

  useEffect(() => {
    if (isOpen) setTimeout(() => setAnimate(true), 10)
    else setAnimate(false)
  }, [isOpen])

  if (!isOpen && !animate) return null

  const handlePay = () => {
    if (!config.mpLink) {
      alert('⚠ El link de Mercado Pago aún no está configurado.\nPedíselo al admin de la tienda.')
      return
    }
    window.open(config.mpLink, '_blank')
  }

  const handleCopyLink = async () => {
    if (!config.mpLink) {
      setCopyFeedback('⚠ No hay link configurado')
      setTimeout(() => setCopyFeedback(''), 3000)
      return
    }
    try {
      await navigator.clipboard.writeText(config.mpLink)
      setCopyFeedback('✅ ¡Link copiado!')
    } catch {
      setCopyFeedback('Copiá manualmente: ' + config.mpLink)
    }
    setTimeout(() => setCopyFeedback(''), 3000)
  }

  const handleWA = () => {
    if (cartItems.length === 0) return
    const waRaw = getWARaw(config.waNumber)
    const msg = encodeURIComponent(buildWAMessage())
    window.open(`https://wa.me/${waRaw}?text=${msg}`, '_blank')
  }

  return (
    <>
      {/* Overlay */}
      <div
        onClick={onClose}
        style={{
          position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.85)',
          zIndex: 200, backdropFilter: 'blur(4px)',
          animation: 'fadeIn 0.25s ease',
        }}
      />

      {/* Panel */}
      <div style={{
        position: 'fixed', right: 0, top: 0, bottom: 0,
        width: 'min(420px, 100vw)',
        background: '#0D0D0D', borderLeft: '3px solid #CC0000',
        zIndex: 201, display: 'flex', flexDirection: 'column',
        transform: animate && isOpen ? 'translateX(0)' : 'translateX(100%)',
        transition: 'transform 0.32s cubic-bezier(0.16,1,0.3,1)',
      }}>
        {/* Header */}
        <div style={{
          padding: '16px 20px', borderBottom: '2px solid #1A1A1A',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        }}>
          <div style={{ fontFamily: "'Rock Salt', cursive", fontSize: '16px', color: '#CC0000' }}>
            🛒 Tu Carrito
          </div>
          <button
            onClick={onClose}
            style={{
              background: 'transparent', border: '1px solid #333', color: '#888',
              width: '32px', height: '32px', cursor: 'pointer', fontSize: '18px',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              transition: 'all 0.2s', borderRadius: '2px',
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = '#CC0000'; e.currentTarget.style.color = '#CC0000' }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = '#333'; e.currentTarget.style.color = '#888' }}
          >
            ✕
          </button>
        </div>

        {/* Items */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '16px 20px' }}>
          {cartItems.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '50px 20px', color: '#444' }}>
              <div style={{ fontSize: '52px', marginBottom: '12px' }}>🛒</div>
              <p style={{ fontFamily: "'Permanent Marker', cursive", fontSize: '16px', marginBottom: '8px' }}>
                Tu carrito está vacío
              </p>
              <p style={{ fontSize: '13px', color: '#333' }}>¡Sumá algo raro!</p>
            </div>
          ) : (
            cartItems.map(({ p, qty, price }) => (
              <div key={p.id} style={{
                display: 'flex', alignItems: 'center', gap: '12px',
                padding: '12px 0', borderBottom: '1px solid #1A1A1A',
              }}>
                <span style={{ fontSize: '30px', width: '38px', textAlign: 'center', flexShrink: 0 }}>
                  {p.emoji}
                </span>
                <div style={{ flex: 1 }}>
                  <div style={{
                    fontFamily: "'Oswald', sans-serif", fontSize: '14px',
                    fontWeight: 700, textTransform: 'uppercase', color: '#F5F0E8',
                  }}>
                    {p.name}
                  </div>
                  <div style={{ fontSize: '12px', color: '#888', marginTop: '2px' }}>
                    {qty} unidad{qty !== 1 ? 'es' : ''}
                    {qty >= 2 && p.price2 > 0 && (
                      <span style={{ color: '#FFD700', marginLeft: '6px' }}>• 2×1 aplicado 🎉</span>
                    )}
                  </div>
                </div>
                <div style={{
                  fontFamily: "'Permanent Marker', cursive", fontSize: '16px',
                  color: '#39FF14', textAlign: 'right', flexShrink: 0,
                }}>
                  ${fmt(price)}
                </div>
                <button
                  onClick={() => onRemove(p.id)}
                  style={{
                    background: 'transparent', border: 'none', color: '#444',
                    cursor: 'pointer', padding: '4px', fontSize: '16px',
                    transition: 'color 0.2s', flexShrink: 0,
                  }}
                  onMouseEnter={e => e.currentTarget.style.color = '#CC0000'}
                  onMouseLeave={e => e.currentTarget.style.color = '#444'}
                >
                  ✕
                </button>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {cartItems.length > 0 && (
          <div style={{ padding: '16px 20px', borderTop: '2px solid #1A1A1A' }}>
            {totalSavings > 0 && (
              <div style={{
                textAlign: 'right', fontSize: '12px', color: '#FFD700',
                marginBottom: '6px',
              }}>
                🎉 Ahorrás ${fmt(totalSavings)} con la promo 2×1
              </div>
            )}
            <div style={{
              display: 'flex', justifyContent: 'space-between', alignItems: 'baseline',
              marginBottom: '16px',
            }}>
              <span style={{
                fontFamily: "'Oswald', sans-serif", fontSize: '18px',
                fontWeight: 700, textTransform: 'uppercase', color: '#888',
              }}>
                TOTAL
              </span>
              <span style={{
                fontFamily: "'Permanent Marker', cursive", fontSize: '30px', color: '#39FF14',
              }}>
                ${fmt(totalPrice)}
              </span>
            </div>

            {/* Pay button */}
            <button
              onClick={handlePay}
              style={{
                width: '100%', padding: '13px', border: '2px solid #FF4444',
                background: '#CC0000', color: '#fff', cursor: 'pointer',
                fontFamily: "'Permanent Marker', cursive", fontSize: '15px',
                letterSpacing: '1px', marginBottom: '8px',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                gap: '8px', transition: 'all 0.2s', borderRadius: '3px',
              }}
              onMouseEnter={e => { e.currentTarget.style.background = '#FF1111'; e.currentTarget.style.boxShadow = '0 0 20px rgba(204,0,0,0.5)' }}
              onMouseLeave={e => { e.currentTarget.style.background = '#CC0000'; e.currentTarget.style.boxShadow = 'none' }}
            >
              💳 Pagar con Mercado Pago
            </button>

            {/* Copy link */}
            <button
              onClick={handleCopyLink}
              style={{
                width: '100%', padding: '8px', background: 'transparent',
                border: '1px solid #333', color: '#888', cursor: 'pointer',
                fontFamily: "'Special Elite', serif", fontSize: '12px',
                marginBottom: '8px', transition: 'all 0.2s', borderRadius: '2px',
              }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = '#FFD700'; e.currentTarget.style.color = '#FFD700' }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = '#333'; e.currentTarget.style.color = '#888' }}
            >
              📋 Copiar Link de Pago
            </button>

            {/* WhatsApp */}
            <button
              onClick={handleWA}
              style={{
                width: '100%', padding: '13px', border: '2px solid #128C7E',
                background: '#25D366', color: '#000', cursor: 'pointer',
                fontFamily: "'Permanent Marker', cursive", fontSize: '15px',
                letterSpacing: '1px', display: 'flex', alignItems: 'center',
                justifyContent: 'center', gap: '8px', transition: 'all 0.2s',
                borderRadius: '3px',
              }}
              onMouseEnter={e => { e.currentTarget.style.background = '#2EE572'; e.currentTarget.style.boxShadow = '0 0 20px rgba(37,211,102,0.4)' }}
              onMouseLeave={e => { e.currentTarget.style.background = '#25D366'; e.currentTarget.style.boxShadow = 'none' }}
            >
              📱 Enviar Comprobante por WhatsApp
            </button>

            {copyFeedback && (
              <div style={{
                textAlign: 'center', fontSize: '11px', color: '#39FF14',
                marginTop: '8px', minHeight: '16px',
              }}>
                {copyFeedback}
              </div>
            )}
          </div>
        )}
      </div>
    </>
  )
}
