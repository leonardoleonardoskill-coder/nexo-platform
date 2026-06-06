'use client'
import { useEffect } from 'react'

export default function AdminPage() {
  useEffect(() => {
    // Redirect to home with #admin hash
    window.location.href = '/#admin'
  }, [])
  return (
    <div style={{ display:'flex', alignItems:'center', justifyContent:'center',
      minHeight:'100vh', background:'#0A0A0A', fontFamily:'sans-serif' }}>
      <div style={{ textAlign:'center', color:'#fff' }}>
        <div style={{ fontSize:40, marginBottom:16 }}>🔐</div>
        <p style={{ color:'#FF6A00', fontWeight:700 }}>A redirecionar para o painel admin...</p>
      </div>
    </div>
  )
}
