'use client'

export default function StudioRedirect() {
  return (
    <div style={{ padding: '40px', fontFamily: 'sans-serif', color: '#F0EBE0', background: '#0E0D0B', minHeight: '100vh' }}>
      <h1>Sanity Studio</h1>
      <p style={{ marginTop: '16px', color: '#6B6560' }}>
        Run the Sanity Studio separately:
      </p>
      <pre style={{ marginTop: '16px', background: '#161410', padding: '16px', borderRadius: '4px', color: '#C9A96E' }}>
        npx sanity dev
      </pre>
      <p style={{ marginTop: '16px', color: '#6B6560' }}>
        Then open: <a href="http://localhost:3333" style={{ color: '#C9A96E' }}>http://localhost:3333</a>
      </p>
    </div>
  )
}
