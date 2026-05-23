import { useState } from 'react'
import './App.css'

function randomHex() {
  return '#' + Math.floor(Math.random() * 0xffffff).toString(16).padStart(6, '0')
}

function hexToRgb(hex) {
  const r = parseInt(hex.slice(1, 3), 16)
  const g = parseInt(hex.slice(3, 5), 16)
  const b = parseInt(hex.slice(5, 7), 16)
  return { r, g, b }
}

function generatePalette() {
  return Array.from({ length: 5 }, randomHex)
}

function App() {
  const [palette, setPalette] = useState(generatePalette)
  const [imageSize, setImageSize] = useState(120)
  const [copied, setCopied] = useState(null)

  function handleCopy(hex) {
    navigator.clipboard.writeText(hex)
    setCopied(hex)
    setTimeout(() => setCopied(null), 1500)
  }

  return (
    <div className="app">
      <nav className="navbar">
        <span className="nav-logo">🎨 Pace</span>
      </nav>

      <main className="main-content">
        <h1 className="page-title">Color Palette Generator</h1>
        <p className="page-subtitle">Click a swatch to copy its hex code.</p>

        {/* Image size demo */}
        <section className="demo-section">
          <h2 className="section-label">🖼 Live CSS Demo — Image Size</h2>
          <p className="section-hint">Drag the slider to change width live!</p>
          <div className="image-demo">
            <img
              src="https://picsum.photos/seed/palette/400/400"
              alt="demo"
              style={{ width: `${imageSize}px`, height: `${imageSize}px` }}
              className="demo-image"
            />
            <div className="slider-row">
              <input
                type="range"
                min="60"
                max="280"
                value={imageSize}
                onChange={e => setImageSize(Number(e.target.value))}
                className="slider"
              />
              <code className="size-label">width: {imageSize}px</code>
            </div>
          </div>
        </section>

        {/* Palette */}
        <section className="demo-section">
          <h2 className="section-label">🎨 Palette</h2>
          <div className="palette">
            {palette.map((hex) => {
              const { r, g, b } = hexToRgb(hex)
              return (
                <div key={hex} className="swatch-card" onClick={() => handleCopy(hex)}>
                  <div className="swatch" style={{ backgroundColor: hex }} />
                  <div className="swatch-info">
                    <span className="hex-code">{copied === hex ? '✓ Copied!' : hex.toUpperCase()}</span>
                    <span className="rgb-code">rgb({r}, {g}, {b})</span>
                  </div>
                </div>
              )
            })}
          </div>
          <button className="generate-btn" onClick={() => setPalette(generatePalette())}>
            Generate New Palette
          </button>
        </section>
      </main>
    </div>
  )
}

export default App