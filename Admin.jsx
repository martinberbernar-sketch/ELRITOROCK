import React, { useState } from 'react'
import { fmt } from '../useStore'

const inputStyle = {
  width: '100%', background: '#000', border: '1px solid #333',
  color: '#F5F0E8', padding: '9px 12px',
  fontFamily: "'Special Elite', serif", fontSize: '13px',
  borderRadius: '2px', outline: 'none', transition: 'border-color 0.2s',
}

const labelStyle = {
  fontSize: '10px', color: '#666', textTransform: 'uppercase',
  letterSpacing: '2px', display: 'block', marginBottom: '5px',
  fontFamily: "'Oswald', sans-serif",
}

const sectionTitle = {
  fontFamily: "'Permanent Marker', cursive", fontSize: '14px',
  color: '#FFD700', margin: '20px 0 10px',
  borderBottom: '1px solid #1A1A1A', paddingBottom: '6px',
}

export default function Admin({ products, config, onUpdateConfig, onAddProduct, onDeleteProduct }) {
  const [form, setForm] = useState({ name: '', emoji: '👕', price1: '', price2: '', img: '' })
  const [toast, setToast] = useState('')

  const showToast = (msg) => {
    setToast(msg)
    setTimeout(() => setToast(''), 3000)
  }

  const handleAdd = () => {
    if (!form.name.trim() || !form.price1) {
      showToast('⚠ Completá al menos nombre y precio unitario')
      return
    }
    onAddProduct({
      name: form.name.trim(),
      emoji: form.emoji || '👕',
      price1: parseInt(form.price1) || 0,
      price2: parseInt(form.price2) || 0,
      img: form.img.trim(),
      category: 'general',
    })
    setForm({ name: '', emoji: '👕', price1: '', price2: '', img: '' })
    showToast('✅ Producto agregado')
  }

  const handleDelete = (id, name) => {
    if (!window.confirm(`¿Eliminar "${name}"?`)) return
    onDeleteProduct(id)
    showToast('🗑 Producto eliminado')
  }

  return (
    <section style={{
      background: '#0D0D0D', border: '2px solid #CC0000',
      padding: '24px 20px', marginBottom: '28px',
      position: 'relative',
    }}>
      {/* Label */}
      <div style={{
        position: 'absolute', top: '-13px', left: '20px',
        background: '#CC0000', color: '#fff',
        fontFamily: "'Permanent Marker', cursive", fontSize: '11px',
        padding: '3px 12px', letterSpacing: '2px',
      }}>
        ⚙ PANEL ADMINISTRADOR
      </div>

      {/* Toast */}
      {toast && (
        <div style={{
          position: 'fixed', top: '80px', right: '20px',
          background: '#1A1A1A', border: '2px solid #39FF14',
          color: '#39FF14', padding: '10px 20px', zIndex: 999,
          fontFamily: "'Permanent Marker', cursive", fontSize: '13px',
          borderRadius: '3px', animation: 'toastIn 0.3s ease',
        }}>
          {toast}
        </div>
      )}

      {/* Config */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '16px', marginBottom: '8px' }}>
        <div>
          <label style={labelStyle}>🔗 Link de Pago — Mercado Pago</label>
          <input
            type="url"
            style={inputStyle}
            value={config.mpLink}
            placeholder="https://link.mercadopago.com.ar/..."
            onChange={e => onUpdateConfig('mpLink', e.target.value)}
            onFocus={e => e.target.style.borderColor = '#CC0000'}
            onBlur={e => e.target.style.borderColor = '#333'}
          />
        </div>
        <div>
          <label style={labelStyle}>📱 WhatsApp para Comprobantes</label>
          <input
            type="text"
            style={inputStyle}
            value={config.waNumber}
            placeholder="+54 9 3492 61-3814"
            onChange={e => onUpdateConfig('waNumber', e.target.value)}
            onFocus={e => e.target.style.borderColor = '#CC0000'}
            onBlur={e => e.target.style.borderColor = '#333'}
          />
        </div>
      </div>

      {/* Product list */}
      <div style={sectionTitle}>📦 Productos del Catálogo ({products.length})</div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', marginBottom: '12px' }}>
        {products.map(p => (
          <div key={p.id} style={{
            background: '#000', border: '1px solid #1A1A1A',
            padding: '10px 14px', display: 'flex', alignItems: 'center', gap: '10px',
          }}>
            <span style={{ fontSize: '20px', flexShrink: 0 }}>{p.emoji}</span>
            <span style={{
              flex: 1, fontFamily: "'Oswald', sans-serif",
              fontSize: '13px', fontWeight: 700, textTransform: 'uppercase',
            }}>
              {p.name}
            </span>
            <span style={{ fontFamily: "'Permanent Marker', cursive", fontSize: '12px', color: '#39FF14', whiteSpace: 'nowrap' }}>
              ${fmt(p.price1)} / ${fmt(p.price2)}
            </span>
            <button
              onClick={() => handleDelete(p.id, p.name)}
              style={{
                background: 'transparent', border: '1px solid #333', color: '#666',
                padding: '4px 10px', cursor: 'pointer', fontSize: '11px',
                transition: 'all 0.2s', borderRadius: '2px', flexShrink: 0,
              }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = '#CC0000'; e.currentTarget.style.color = '#CC0000' }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = '#333'; e.currentTarget.style.color = '#666' }}
            >
              ✕ Eliminar
            </button>
          </div>
        ))}
      </div>

      {/* Add product form */}
      <div style={{ background: '#000', border: '1px dashed #333', padding: '16px' }}>
        <div style={{ fontFamily: "'Permanent Marker', cursive", fontSize: '12px', color: '#39FF14', marginBottom: '12px' }}>
          ✚ AGREGAR NUEVO PRODUCTO
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '10px', marginBottom: '10px' }}>
          <div>
            <label style={labelStyle}>Nombre</label>
            <input type="text" style={inputStyle} placeholder="Remera Rock" value={form.name}
              onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
              onFocus={e => e.target.style.borderColor = '#CC0000'}
              onBlur={e => e.target.style.borderColor = '#333'} />
          </div>
          <div>
            <label style={labelStyle}>Emoji</label>
            <input type="text" style={inputStyle} placeholder="👕" value={form.emoji}
              onChange={e => setForm(f => ({ ...f, emoji: e.target.value }))}
              onFocus={e => e.target.style.borderColor = '#CC0000'}
              onBlur={e => e.target.style.borderColor = '#333'} />
          </div>
          <div>
            <label style={labelStyle}>Precio ×1 ($)</label>
            <input type="number" style={inputStyle} placeholder="22000" value={form.price1}
              onChange={e => setForm(f => ({ ...f, price1: e.target.value }))}
              onFocus={e => e.target.style.borderColor = '#CC0000'}
              onBlur={e => e.target.style.borderColor = '#333'} />
          </div>
          <div>
            <label style={labelStyle}>Precio ×2 ($)</label>
            <input type="number" style={inputStyle} placeholder="40000" value={form.price2}
              onChange={e => setForm(f => ({ ...f, price2: e.target.value }))}
              onFocus={e => e.target.style.borderColor = '#CC0000'}
              onBlur={e => e.target.style.borderColor = '#333'} />
          </div>
        </div>
        <div style={{ marginBottom: '12px' }}>
          <label style={labelStyle}>URL de Foto (opcional)</label>
          <input type="url" style={inputStyle} placeholder="https://i.imgur.com/ejemplo.jpg" value={form.img}
            onChange={e => setForm(f => ({ ...f, img: e.target.value }))}
            onFocus={e => e.target.style.borderColor = '#CC0000'}
            onBlur={e => e.target.style.borderColor = '#333'} />
        </div>
        <button
          onClick={handleAdd}
          style={{
            width: '100%', background: '#CC0000', border: 'none', color: '#fff',
            padding: '11px', cursor: 'pointer',
            fontFamily: "'Permanent Marker', cursive", fontSize: '14px',
            letterSpacing: '1px', transition: 'all 0.2s', borderRadius: '2px',
          }}
          onMouseEnter={e => e.currentTarget.style.background = '#FF1111'}
          onMouseLeave={e => e.currentTarget.style.background = '#CC0000'}
        >
          ✚ Agregar Producto
        </button>
      </div>
    </section>
  )
}
